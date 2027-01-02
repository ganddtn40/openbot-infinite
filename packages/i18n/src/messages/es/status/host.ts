import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/host";

export const messages = {
  "status.host.sessionRecovery":
    "Openbot Infinite no puede leer la sesión guardada. Es posible que el llavero original esté bloqueado o no esté disponible. Recupera el acceso y reinicia el servidor antes de volver a iniciar sesión o restablecer la bóveda.",
  "status.host.registered": "Se registró este Openbot Infinite para el acceso WebRTC.",
  "status.host.keyRotated": "Clave del servidor cambiada. Los dispositivos vinculados siguen vinculados.",
  "status.host.identityUpdated": "Identidad del servidor actualizada.",
  "status.host.starting": "Iniciando el host WebRTC…",
  "status.host.ready": "Este Openbot Infinite está listo para conexiones WebRTC.",
  "status.host.readyEmailSubject": "Tu servidor de Openbot Infinite está listo",
  "status.host.readyEmailTitle": "Tu servidor está listo",
  "status.host.readyEmailInstructions":
    "Inicia sesión en Openbot Infinite con esta dirección de correo electrónico. Luego selecciona {name} en tu lista de servidores.",
  "status.host.readyEmailOpen": "Ir a Openbot Infinite",
  "status.host.readyEmailHelp": "¿Necesitas ayuda? Responde a este correo.",
  "status.host.readyEmailFooter": "Recibes este correo porque pediste un servidor personalizado.",
  "status.host.computerLinkEmailSubject": "Configura Openbot Infinite en tu equipo",
  "status.host.computerLinkEmailIntro": "Abre este correo en tu equipo. Tu teléfono lo está esperando.",
  "status.host.computerLinkEmailStepInstall": "Descarga e instala Openbot Infinite.",
  "status.host.computerLinkEmailStepSignIn": "Inicia sesión con esta dirección de correo.",
  "status.host.computerLinkEmailStepPhone": "Vuelve a tu teléfono. Se conecta solo.",
  "status.host.computerLinkEmailDownload": "Descargar Openbot Infinite",
  "status.host.computerLinkEmailFooter":
    "Recibes este correo porque lo pediste en la app Openbot Infinite de tu teléfono.",
  "status.host.signalLost": "Otros dispositivos no pueden llegar a este Openbot Infinite ahora. Se vuelve a conectar.",
  "status.host.stopping": "Haciendo privado este Openbot Infinite…",
  "status.host.private": "Este Openbot Infinite es privado.",
  "status.host.removed": "Este Openbot Infinite se quitó de tu cuenta. Publícalo de nuevo para compartirlo.",
} as const satisfies PartialTranslation<typeof source>;
