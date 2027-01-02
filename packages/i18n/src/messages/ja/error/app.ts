import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/app";

export const messages = {
  "error.app.externalLinkProtocol": "外部ブラウザーで開けるのは HTTP(S) リンクのみです。",
  "error.app.notificationsUnsupported": "このシステムはデスクトップ通知に対応していません。",
  "error.app.notificationSettingsMissing": "このシステムには通知設定のページがありません。",
  "error.app.notReady": "Openbot Infinite の準備ができていません。",
  "error.app.macSecureStorageUnavailable": "macOS のセキュアストレージを利用できません。",
  "error.app.secretStorageUnavailable": "システムのシークレットストレージを利用できません。",
  "error.app.remoteIdentityUnavailable": "リモートホストの ID を利用できません。",
  "error.app.iceServersMissing": "Remote Signal からまだ ICE サーバーが提供されていません。",
  "error.app.finishLocalTest": "ディスプレイを切り替える前に、ローカルテストを終了してください。",
  "error.app.windowBlockedBySecuritySoftware":
    "このコンピューターのセキュリティソフトが Openbot Infinite のウィンドウを停止した可能性があります。セキュリティソフト（Kaspersky など）で Openbot Infinite.exe を信頼するアプリケーションに追加してから、Openbot Infinite をもう一度起動してください。",
  "error.app.fileWindowUnavailable":
    "この Linux デスクトップではファイルウィンドウの画像を読み込めないため、Openbot Infinite はファイルウィンドウを開けません。bubblewrap をインストールまたは修復し、ファイル選択に対応したデスクトップポータル（xdg-desktop-portal-gtk など）をインストールしてから、Openbot Infinite を再起動してください。",
} as const satisfies PartialTranslation<typeof source>;
