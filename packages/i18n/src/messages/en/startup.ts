import { defineMessages } from "../../message";

export const messages = defineMessages("startup", {
  "startup.failedTitle": "Openbot Infinite couldn’t start",
  "startup.failedBody":
    "{message}\n\nYour local data was not reset or overwritten. See the troubleshooting guide for recovery steps.",
  "startup.damagedDataBody":
    "The Openbot Infinite data on this computer is damaged, and Openbot Infinite cannot open it. Your local data was not reset or overwritten.\n\nDo not delete the Openbot Infinite data folder. Make a copy of it before you try again. If Openbot Infinite does not open after several tries, it shows a recovery window. There you can export the diagnostics and send the file with your report.",
  "startup.archiveChangedTitle": "Openbot Infinite files were changed",
  "startup.archiveChangedBody":
    "Another program changed the Openbot Infinite file app.asar. Openbot Infinite runs now, but it will not open after you quit it.\n\nTo repair Openbot Infinite, install it again. Your local data stays.",
  "startup.archiveChangedDownload": "Download Openbot Infinite",
  "startup.filesDamagedBody":
    "Some Openbot Infinite files are damaged or missing.\n\nTo repair Openbot Infinite, install it again. Your local data stays.",
  "startup.newerDataUpdatingTitle": "Updating Openbot Infinite",
  "startup.newerDataUpdatingBody":
    "A newer version of Openbot Infinite saved your data. Openbot Infinite installs the latest version and then opens again.\n\nYour local data was not reset or overwritten.",
  "startup.newerDataTitle": "Install the latest Openbot Infinite",
  "startup.newerDataBody":
    "A newer version of Openbot Infinite saved your data, and this version ({version}) cannot open it. Install the latest version to open your data.\n\nYour local data was not reset or overwritten.",
  "startup.newerDataDownload": "Download Openbot Infinite",
  "startup.newerDataGuide": "Open guide",
  "startup.newerDataQuit": "Quit",
  "startup.newerDataLoopTitle": "The latest Openbot Infinite did not open",
  "startup.newerDataLoopBody":
    "A newer version of Openbot Infinite saved your data, and this version ({version}) cannot open it. Openbot Infinite {loopVersion} stopped before it opened several times in a row, so it is not installed again.\n\nInstall a version newer than {loopVersion} when one is available. To get help, open the guide.\n\nYour local data was not reset or overwritten.",
  "startup.missingDataTitle": "Openbot Infinite cannot find your agents and chats",
  "startup.missingDataBody":
    "This computer has agent folders from an earlier use of Openbot Infinite, but the Openbot Infinite data file is missing. If you continue, Openbot Infinite starts with no agents and no chats. The agent folders stay.\n\nIf you have a backup, quit Openbot Infinite and restore the Openbot Infinite data folder first.",
  "startup.missingDataStart": "Start empty",
  "startup.newerDataReleases": "Show releases",
  "startup.windowBlockedTitle": "Openbot Infinite couldn’t open its window",
  "startup.windowBlockedBody":
    "Security software on this computer probably stopped the Openbot Infinite window. Install the latest version of Openbot Infinite, then start it again. If Openbot Infinite still does not open, add Openbot Infinite.exe as a trusted application in your security software. Smart App Control in Windows Security has no setting for this.\n\nYour local data was not reset or overwritten.",
  "startup.windowBlockedUpdatingBody":
    "Security software on this computer probably stopped the Openbot Infinite window. Openbot Infinite installs the latest version and then opens again.\n\nYour local data was not reset or overwritten.",
  "startup.recoveryWindowTitle": "Openbot Infinite recovery",
  "startup.recoveryTitle": "Openbot Infinite did not open",
  "startup.recoveryBody": {
    one: "Openbot Infinite {version} stopped before it opened, {count} time in a row. Your local data was not reset or overwritten.",
    other:
      "Openbot Infinite {version} stopped before it opened, {count} times in a row. Your local data was not reset or overwritten.",
  },
  "startup.recoveryHint":
    "Try again, or install the last version that opened. To get help, export the diagnostics and send the file with your report.",
  "startup.recoveryHintLatest":
    "Openbot Infinite found no earlier version that can open your data. Try again, or install the latest version. To get help, export the diagnostics and send the file with your report.",
  "startup.recoveryHintDamagedData":
    "The Openbot Infinite data on this computer is damaged. Another version of Openbot Infinite cannot open it. Do not delete the data folder: open it and make a copy. Then export the diagnostics and send the file with your report.",
  "startup.recoveryRetry": "Try again",
  "startup.recoveryPreviousVersion": "Download previous version",
  "startup.recoveryLatestVersion": "Download latest version",
  "startup.recoveryExportDiagnostics": "Export diagnostics",
  "startup.recoveryOpenDataFolder": "Open data folder",
  "startup.recoveryQuit": "Quit",
  "startup.recoveryDiagnosticsSaved": "The diagnostics file is saved.",
  "startup.recoveryActionFailed": "Openbot Infinite could not do this action.",
  "startup.databaseTitle": "Getting your data ready",
  "startup.databaseBody": "Openbot Infinite opens by itself when this is done.",
  "startup.databaseReading": "Reading your data",
  "startup.databaseReadAmount": "{read} of {total}",
  "startup.databaseUpdating": "Updating your data for this version",
  "startup.databaseChecking": "Checking your data for damage",
});
