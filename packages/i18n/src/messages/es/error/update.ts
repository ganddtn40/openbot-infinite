import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/update";

export const messages = {
  "error.update.unsupported": "Las actualizaciones están disponibles en las versiones de escritorio instaladas.",
  "error.update.notReady": "No hay ninguna actualización lista para instalar.",
  "error.update.restartFailed": "Openbot Infinite no pudo reiniciarse para instalar la actualización.",
  "error.update.downloadStalled": "La descarga de la actualización dejó de responder. Inténtalo de nuevo.",
  "error.update.downloadStopped":
    "La descarga de la actualización se detuvo. Comprueba la conexión a internet y vuelve a intentarlo.",
  "error.update.downloadNotChecked":
    "Openbot Infinite descargó la actualización, pero no pudo terminar de comprobarla. Inténtalo de nuevo.",
  "error.update.installFailed":
    "No se pudo instalar la actualización. Cierra y vuelve a abrir Openbot Infinite e inténtalo de nuevo.",
  "error.update.notInstalled": "El último reinicio no instaló la actualización. Reinicia para intentarlo de nuevo.",
  "error.update.notInstalledAgain":
    "La actualización volvió a no instalarse. Descarga Openbot Infinite de openbot.run/download e instálalo manualmente.",
  "error.update.needsAdministrator":
    "Openbot Infinite no pudo instalar la actualización por sí solo, porque macOS pide una contraseña de administrador para reemplazar Openbot Infinite. Haz clic en Reiniciar en este ordenador y luego introduce la contraseña.",
  "error.update.downloadFailed": "No se pudo descargar la actualización. Inténtalo de nuevo.",
  "error.update.signatureNotConfirmed":
    "Openbot Infinite no pudo verificar la actualización. Inténtalo de nuevo. Si el error continúa, descarga Openbot Infinite desde openbot.run/download.",
  "error.update.macSignatureRejected":
    "macOS no pudo verificar la firma de la actualización. Descarga Openbot Infinite de openbot.run/download e instálalo manualmente.",
  "error.update.checkFailed": "No se pudieron buscar actualizaciones. Inténtalo de nuevo.",
  "error.update.checkStalled": "La búsqueda de actualizaciones dejó de responder. Inténtalo de nuevo.",
  "error.update.checkOffline":
    "No se pudo acceder al servicio de actualizaciones. Comprueba tu conexión a Internet e inténtalo de nuevo.",
  "error.update.checkUnavailable":
    "El servicio de actualizaciones no respondió. Openbot Infinite lo volverá a intentar automáticamente en unos minutos.",
  "error.update.checkUnavailableLater":
    "El servicio de actualizaciones no respondió. Openbot Infinite lo volverá a intentar automáticamente en aproximadamente una hora.",
  "error.update.checkNoRelease":
    "No se encontró ninguna actualización publicada para esta plataforma. Openbot Infinite lo volverá a intentar automáticamente en unos minutos.",
  "error.update.checkNoReleaseLater":
    "No se encontró ninguna actualización publicada para esta plataforma. Openbot Infinite lo volverá a intentar automáticamente en aproximadamente una hora.",
  "error.update.managedByNix":
    "Nix instala las actualizaciones de esta copia de Openbot Infinite. Actualízala con Nix.",
  "error.update.managedByHost":
    "El host instala las actualizaciones en este Mac. La actualización permanecerá lista hasta que se ejecute el mantenimiento del host.",
  "error.update.siblingSession":
    "Otra sesión de Openbot Infinite sigue ejecutándose desde esta aplicación. Primero detén Openbot Infinite en todas las demás cuentas de usuario de macOS y vuelve a instalar la actualización.",
  "error.update.siblingSessionSameAccount":
    "Otro proceso de Openbot Infinite sigue ejecutándose en esta cuenta de usuario. Ciérralo y vuelve a instalar la actualización.",
  "error.update.siblingCheckFailed":
    "No se pudieron verificar otras sesiones de Openbot Infinite. Inténtalo de nuevo antes de instalar.",
  "error.update.readOnlyLocation":
    "Openbot Infinite no puede instalar actualizaciones desde esta ubicación. Cierra Openbot Infinite. En Finder, arrastra Openbot Infinite a la carpeta Aplicaciones (si ya está allí, sácalo y vuelve a ponerlo). Después abre Openbot Infinite e instala la actualización de nuevo.",
  "error.update.appImageMissing":
    "Openbot Infinite no puede instalar la actualización porque su archivo AppImage se movió, se renombró o se reemplazó. Cierra Openbot Infinite y vuelve a abrir el archivo AppImage.",
  "error.update.appImageReadOnly":
    "Openbot Infinite no puede instalar actualizaciones en la carpeta de su archivo AppImage. Cierra Openbot Infinite, mueve el archivo AppImage a una carpeta de tu carpeta personal, ábrelo e instala la actualización de nuevo.",
  "error.update.remoteDisabled":
    "Las actualizaciones por parte de administradores del servidor están desactivadas en este equipo.",
  "error.update.restartStarted": "Openbot Infinite ya se está reiniciando para instalar la actualización.",
  "error.update.alreadyRestarting": "Openbot Infinite ya se está reiniciando.",
} as const satisfies PartialTranslation<typeof source>;
