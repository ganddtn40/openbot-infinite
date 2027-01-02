import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/host";

export const messages = {
  "status.host.sessionRecovery":
    "Openbot Infinite は保存されたセッションを読み取れません。元のキーリングがロックされているか、見つからない可能性があります。再ログインや保管庫のリセットの前に、元のキーリングにアクセスできるようにして、サーバーを再起動してください。",
  "status.host.registered": "この Openbot Infinite を WebRTC アクセス用に登録しました。",
  "status.host.keyRotated": "サーバーキーを変更しました。ペアリング済みのデバイスはそのままです。",
  "status.host.identityUpdated": "サーバーの ID を更新しました。",
  "status.host.starting": "WebRTC ホストを起動しています…",
  "status.host.ready": "この Openbot Infinite は WebRTC 接続の準備ができています。",
  "status.host.readyEmailSubject": "Openbot Infinite サーバーの準備ができました",
  "status.host.readyEmailTitle": "サーバーの準備ができました",
  "status.host.readyEmailInstructions":
    "このメールアドレスで Openbot Infinite にサインインしてください。次に、サーバー一覧から「{name}」を選択してください。",
  "status.host.readyEmailOpen": "Openbot Infinite を開く",
  "status.host.readyEmailHelp": "お困りの場合は、このメールにご返信ください。",
  "status.host.readyEmailFooter": "このメールは、カスタムサーバーをご注文いただいた方にお送りしています。",
  "status.host.computerLinkEmailSubject": "コンピューターで Openbot Infinite を設定しましょう",
  "status.host.computerLinkEmailIntro":
    "このメールをコンピューターで開いてください。スマートフォンが接続を待っています。",
  "status.host.computerLinkEmailStepInstall": "Openbot Infinite をダウンロードしてインストールします。",
  "status.host.computerLinkEmailStepSignIn": "このメールアドレスでサインインします。",
  "status.host.computerLinkEmailStepPhone": "スマートフォンに戻ります。自動で接続します。",
  "status.host.computerLinkEmailDownload": "Openbot Infinite をダウンロード",
  "status.host.computerLinkEmailFooter":
    "このメールは、スマートフォンの Openbot Infinite アプリでリクエストした方にお送りしています。",
  "status.host.signalLost": "現在、ほかのデバイスからこの Openbot Infinite に接続できません。再接続しています。",
  "status.host.stopping": "この Openbot Infinite を非公開にしています…",
  "status.host.private": "この Openbot Infinite は非公開です。",
  "status.host.removed":
    "この Openbot Infinite はアカウントから削除されました。共有するには、もう一度公開してください。",
} as const satisfies PartialTranslation<typeof source>;
