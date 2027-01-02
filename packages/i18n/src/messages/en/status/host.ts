import { defineMessages } from "../../../message";

export const messages = defineMessages("status.host", {
  "status.host.sessionRecovery":
    "Openbot Infinite cannot read the saved session. The original keyring may be locked or missing. Restore access to it and restart the server before you sign in again or reset the Vault.",
  "status.host.registered": "Registered this Openbot Infinite for WebRTC access.",
  "status.host.keyRotated": "Server key changed. Paired devices stay paired.",
  "status.host.identityUpdated": "Server identity updated.",
  "status.host.starting": "Starting the WebRTC host…",
  "status.host.ready": "This Openbot Infinite is ready for WebRTC connections.",
  "status.host.readyEmailSubject": "Your Openbot Infinite server is ready",
  "status.host.readyEmailTitle": "Your server is ready",
  "status.host.readyEmailInstructions":
    "Sign in to Openbot Infinite with this email address. Then select {name} from your server list.",
  "status.host.readyEmailOpen": "Go to Openbot Infinite",
  "status.host.readyEmailHelp": "Need help? Reply to this email.",
  "status.host.readyEmailFooter": "You received this email because you ordered a custom server.",
  "status.host.computerLinkEmailSubject": "Set up Openbot Infinite on your computer",
  "status.host.computerLinkEmailIntro": "Open this email on your computer. Your phone waits for it.",
  "status.host.computerLinkEmailStepInstall": "Download and install Openbot Infinite.",
  "status.host.computerLinkEmailStepSignIn": "Sign in with this email address.",
  "status.host.computerLinkEmailStepPhone": "Go back to your phone. It connects by itself.",
  "status.host.computerLinkEmailDownload": "Download Openbot Infinite",
  "status.host.computerLinkEmailFooter":
    "You received this email because you asked for it in the Openbot Infinite app on your phone.",
  "status.host.signalLost": "Other devices cannot reach this Openbot Infinite now. It connects again.",
  "status.host.stopping": "Making this Openbot Infinite private…",
  "status.host.private": "This Openbot Infinite is private.",
  "status.host.removed": "This Openbot Infinite was removed from your account. Publish it again to share it.",
});
