# Rebuilds the OpenCode Infinite plugin bundle and embeds it in OpenBot's backend.
# Usage: powershell -NoProfile -ExecutionPolicy Bypass -File scripts\build-infinite-plugin.ps1
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
Push-Location $root
try {
  $bundle = Join-Path $env:TEMP 'infinite-plugin-bundle.js'
  bun build infinite-plugin/index.ts --outfile $bundle --target node --format esm `
    --external '@opencode/plugin' --external '@opencode/client'
  if ($LASTEXITCODE -ne 0) { throw "bun build failed with exit code $LASTEXITCODE" }
  Copy-Item $bundle (Join-Path $root 'infinite-plugin\index.bundle.js') -Force
  $source = [System.IO.File]::ReadAllText($bundle)
  $json = ConvertTo-Json $source -Compress
  $ts = @"
// Generated from infinite-plugin/index.ts (opencode-infinite plugin v0.7.2, GPL-3.0-only) via `"bun build --target node --format esm --external @opencode/plugin --external @opencode/client`".
// Do not edit by hand; rebuild with scripts/build-infinite-plugin.ps1.
export const OPENCODE_INFINITE_PLUGIN_SOURCE: string = $json;
"@
  [System.IO.File]::WriteAllText((Join-Path $root 'src\backend\opencode-infinite-plugin-source.ts'), "`n" + $ts, (New-Object System.Text.UTF8Encoding($false)))
  'rebuilt infinite plugin bundle'
} finally {
  Pop-Location
}
