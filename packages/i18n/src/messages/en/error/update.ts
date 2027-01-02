import { defineMessages } from "../../../message";

export const messages = defineMessages("error.update", {
  "error.update.unsupported": "Updates are available in installed desktop builds.",
  "error.update.notReady": "An update is not ready to install.",
  "error.update.restartFailed": "Openbot Infinite could not restart to install the update.",
  "error.update.downloadStalled": "The update download stopped responding. Try again.",
  "error.update.downloadStopped": "The update download stopped. Check the internet connection, then try again.",
  "error.update.downloadNotChecked":
    "Openbot Infinite downloaded the update, but could not finish checking it. Try again.",
  "error.update.installFailed": "Could not install the update. Quit and reopen Openbot Infinite, then try again.",
  "error.update.notInstalled": "The last restart did not install the update. Restart to try again.",
  "error.update.notInstalledAgain":
    "The update did not install again. Download Openbot Infinite from openbot.run/download and install it manually.",
  "error.update.needsAdministrator":
    "Openbot Infinite could not install the update by itself, because macOS asks for an administrator password to replace Openbot Infinite. Click Restart on this computer, then enter the password.",
  "error.update.downloadFailed": "Could not download the update. Try again.",
  "error.update.signatureNotConfirmed":
    "Openbot Infinite could not verify the update. Try again. If this error continues, download Openbot Infinite from openbot.run/download.",
  "error.update.macSignatureRejected":
    "macOS could not verify the update’s signature. Download Openbot Infinite from openbot.run/download and install it manually.",
  "error.update.checkFailed": "Could not check for updates. Try again.",
  "error.update.checkStalled": "The update check stopped responding. Try again.",
  "error.update.checkOffline": "Could not reach the update service. Check your internet connection, then try again.",
  "error.update.checkUnavailable":
    "The update service did not answer. Openbot Infinite tries again on its own in a few minutes.",
  "error.update.checkUnavailableLater":
    "The update service did not answer. Openbot Infinite tries again on its own in about an hour.",
  "error.update.checkNoRelease":
    "No published update was found for this platform. Openbot Infinite tries again on its own in a few minutes.",
  "error.update.checkNoReleaseLater":
    "No published update was found for this platform. Openbot Infinite tries again on its own in about an hour.",
  "error.update.managedByNix": "Nix installs updates for this copy of Openbot Infinite. Update it with Nix.",
  "error.update.managedByHost":
    "Updates on this Mac are installed by the host. The update stays ready until the host's maintenance runs.",
  "error.update.siblingSession":
    "Another Openbot Infinite session is still running from this application. Stop Openbot Infinite in every other macOS user account first, then install the update again.",
  "error.update.siblingSessionSameAccount":
    "Another Openbot Infinite process is still running in this user account. Quit it, then install the update again.",
  "error.update.siblingCheckFailed": "Could not verify other Openbot Infinite sessions. Try again before installing.",
  "error.update.readOnlyLocation":
    "Openbot Infinite cannot install updates from this location. Quit Openbot Infinite. In Finder, drag Openbot Infinite into the Applications folder (if it is already there, drag it out and back in). Then open Openbot Infinite and install the update again.",
  "error.update.appImageMissing":
    "Openbot Infinite cannot install the update because its AppImage file was moved, renamed or replaced. Quit Openbot Infinite, then open the AppImage file again.",
  "error.update.appImageReadOnly":
    "Openbot Infinite cannot install updates in the folder of its AppImage file. Quit Openbot Infinite, move the AppImage file to a folder in your home folder, then open it and install the update again.",
  "error.update.remoteDisabled": "Updates from server admins are turned off on this computer.",
  "error.update.restartStarted": "Openbot Infinite is already restarting to install the update.",
  "error.update.alreadyRestarting": "Openbot Infinite is already restarting.",
});
