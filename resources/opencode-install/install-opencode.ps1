# Downloads and installs the pinned OpenCode CLI (win32-x64) into the current user's provider
# runtime folder so OpenCode Infinite models work on first start. Pinned values mirror
# native-runtime.lock.json opencode.win32-x64. Setup runs this once; a failure is non-fatal.

param([string]$AppData = $env:APPDATA)

$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$Version = '2.4.5'
$Target = 'win32-x64'
$ExecutableName = 'opencode.exe'
$ArchiveUrl = 'https://registry.npmjs.org/@opencode/cli-windows-x64/-/cli-windows-x64-2.4.5.tgz'
$ArchiveSha256 = 'ff0db34450e5f956b02398b6715d7a5ee64ec7a82fa5b8e0242426d9df7fd026'
$BinarySha256 = '860f7170dc786f96d56538b6983da4fd1c5b52bece8e2ecc302a5fd94760d3c6'
$LicenseUrl = 'https://registry.npmjs.org/opencode-ai/-/opencode-ai-1.19.6.tgz'
$LicenseSha256 = '625f0f619133f89bbbb2abe37369613dfa1885eba1e50d02170deb62bb42cb6b'

function Get-Sha256([string]$Path) {
  (Get-FileHash -LiteralPath $Path -Algorithm SHA256).Hash.ToLowerInvariant()
}

function Get-EmptyDirectory([string]$Path) {
  if (Test-Path -LiteralPath $Path) { Remove-Item -LiteralPath $Path -Recurse -Force }
  New-Item -ItemType Directory -Path $Path | Out-Null
}

function Get-File([string]$Url, [string]$Destination) {
  $lastError = $null
  for ($attempt = 1; $attempt -le 3; $attempt++) {
    $client = New-Object Net.WebClient
    try {
      $client.Headers.Add('User-Agent', 'OpenBot-runtime-installer')
      $client.DownloadFile($Url, $Destination)
      return
    } catch {
      $lastError = $_
      Start-Sleep -Seconds ($attempt * 3)
    } finally {
      $client.Dispose()
    }
  }
  throw $lastError
}

$targetRoot = Join-Path $AppData "OpenBot\provider-runtimes\opencode\$Target\$Version"
$targetExe = Join-Path $targetRoot "bin\$ExecutableName"
$targetLicense = Join-Path $targetRoot 'LICENSE'

if ((Test-Path -LiteralPath $targetExe) -and (Test-Path -LiteralPath $targetLicense)) {
  if (((Get-Sha256 $targetExe) -eq $BinarySha256) -and ((Get-Sha256 $targetLicense) -eq $LicenseSha256)) {
    exit 0
  }
}

$work = Join-Path ([IO.Path]::GetTempPath()) ('openbot-opencode-' + [Guid]::NewGuid().ToString('N'))
$install = Join-Path (Split-Path -Parent $targetRoot) ('.installing-' + [Guid]::NewGuid().ToString('N'))
$tar = Join-Path $env:SystemRoot 'System32\tar.exe'
if (-not (Test-Path -LiteralPath $tar)) { $tar = 'tar.exe' }

try {
  New-Item -ItemType Directory -Path $work | Out-Null

  $archive = Join-Path $work 'cli.tgz'
  Get-File $ArchiveUrl $archive
  if ((Get-Sha256 $archive) -ne $ArchiveSha256) {
    throw 'OpenCode archive checksum mismatch.'
  }
  $cliRoot = Join-Path $work 'cli'
  New-Item -ItemType Directory -Path $cliRoot | Out-Null
  & $tar -xzf $archive -C $cliRoot
  if ($LASTEXITCODE -ne 0) { throw "tar failed extracting OpenCode archive ($LASTEXITCODE)." }

  $licenseArchive = Join-Path $work 'license.tgz'
  Get-File $LicenseUrl $licenseArchive
  $licenseRoot = Join-Path $work 'license'
  New-Item -ItemType Directory -Path $licenseRoot | Out-Null
  & $tar -xzf $licenseArchive -C $licenseRoot
  if ($LASTEXITCODE -ne 0) { throw "tar failed extracting OpenCode license ($LASTEXITCODE)." }

  $sourceExe = Join-Path $cliRoot "package\bin\$ExecutableName"
  $sourceLicense = Join-Path $licenseRoot 'package\LICENSE'
  if (-not (Test-Path -LiteralPath $sourceExe)) { throw 'OpenCode executable missing from archive.' }
  if (-not (Test-Path -LiteralPath $sourceLicense)) { throw 'OpenCode license missing from archive.' }
  if ((Get-Sha256 $sourceExe) -ne $BinarySha256) { throw 'OpenCode executable checksum mismatch.' }
  if ((Get-Sha256 $sourceLicense) -ne $LicenseSha256) { throw 'OpenCode license checksum mismatch.' }

  New-Item -ItemType Directory -Path (Join-Path $install 'bin') -Force | Out-Null
  Copy-Item -LiteralPath $sourceExe -Destination (Join-Path $install "bin\$ExecutableName")
  Copy-Item -LiteralPath $sourceLicense -Destination (Join-Path $install 'LICENSE')
  $manifest = '{"layoutVersion":1,"version":"' + $Version + '","target":"' + $Target + '","executable":"bin/' + $ExecutableName + '"}' + "`n"
  [IO.File]::WriteAllText((Join-Path $install 'opencode-package.json'), $manifest, (New-Object Text.UTF8Encoding($false)))

  if (Test-Path -LiteralPath $targetRoot) { Remove-Item -LiteralPath $targetRoot -Recurse -Force }
  Move-Item -LiteralPath $install -Destination $targetRoot
  if (-not (Test-Path -LiteralPath $targetExe)) { throw 'OpenCode install did not land.' }
  exit 0
} catch {
  Write-Host ("OpenCode install failed: " + $_.Exception.Message)
  exit 1
} finally {
  if (Test-Path -LiteralPath $work) { Remove-Item -LiteralPath $work -Recurse -Force -ErrorAction SilentlyContinue }
  if (Test-Path -LiteralPath $install) { Remove-Item -LiteralPath $install -Recurse -Force -ErrorAction SilentlyContinue }
}
