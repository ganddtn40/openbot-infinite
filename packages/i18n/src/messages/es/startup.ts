import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/startup";

export const messages = {
  "startup.failedTitle": "Openbot Infinite no pudo iniciarse",
  "startup.failedBody":
    "{message}\n\nTus datos locales no se han restablecido ni sobrescrito. Consulta la guía de solución de problemas para recuperarlos.",
  "startup.damagedDataBody":
    "Los datos de Openbot Infinite en este ordenador están dañados y Openbot Infinite no puede abrirlos. Tus datos locales no se restablecieron ni se sobrescribieron.\n\nNo elimines la carpeta de datos de Openbot Infinite. Haz una copia antes de volver a intentarlo. Si Openbot Infinite no se abre después de varios intentos, muestra una ventana de recuperación. Allí puedes exportar el diagnóstico y enviar el archivo con tu informe.",
  "startup.archiveChangedTitle": "Se cambiaron archivos de Openbot Infinite",
  "startup.archiveChangedBody":
    "Otro programa cambió el archivo app.asar de Openbot Infinite. Openbot Infinite funciona ahora, pero no se abrirá después de cerrarlo.\n\nPara repararlo, vuelve a instalar Openbot Infinite. Tus datos locales se conservan.",
  "startup.archiveChangedDownload": "Descargar Openbot Infinite",
  "startup.filesDamagedBody":
    "Algunos archivos de Openbot Infinite están dañados o faltan.\n\nPara repararlo, vuelve a instalar Openbot Infinite. Tus datos locales se conservan.",
  "startup.newerDataUpdatingTitle": "Actualizando Openbot Infinite",
  "startup.newerDataUpdatingBody":
    "Una versión más reciente de Openbot Infinite guardó tus datos. Openbot Infinite instala la última versión y luego se abre de nuevo.\n\nTus datos locales no se restablecieron ni se sobrescribieron.",
  "startup.newerDataTitle": "Instala la última versión de Openbot Infinite",
  "startup.newerDataBody":
    "Una versión más reciente de Openbot Infinite guardó tus datos y esta versión ({version}) no puede abrirlos. Instala la última versión para abrir tus datos.\n\nTus datos locales no se restablecieron ni se sobrescribieron.",
  "startup.newerDataDownload": "Descargar Openbot Infinite",
  "startup.newerDataGuide": "Abrir guía",
  "startup.newerDataQuit": "Salir",
  "startup.newerDataLoopTitle": "La última versión de Openbot Infinite no se abrió",
  "startup.newerDataLoopBody":
    "Una versión más reciente de Openbot Infinite guardó tus datos y esta versión ({version}) no puede abrirlos. Openbot Infinite {loopVersion} se detuvo antes de abrirse varias veces seguidas, así que no se vuelve a instalar.\n\nInstala una versión más reciente que {loopVersion} cuando esté disponible. Para obtener ayuda, abre la guía.\n\nTus datos locales no se restablecieron ni se sobrescribieron.",
  "startup.missingDataTitle": "Openbot Infinite no encuentra tus agentes ni tus chats",
  "startup.missingDataBody":
    "Este ordenador tiene carpetas de agentes de un uso anterior de Openbot Infinite, pero falta el archivo de datos de Openbot Infinite. Si continúas, Openbot Infinite se iniciará sin agentes ni chats. Las carpetas de los agentes se conservan.\n\nSi tienes una copia de seguridad, sal de Openbot Infinite y restaura primero la carpeta de datos de Openbot Infinite.",
  "startup.missingDataStart": "Iniciar vacío",
  "startup.newerDataReleases": "Ver versiones",
  "startup.windowBlockedTitle": "Openbot Infinite no pudo abrir su ventana",
  "startup.windowBlockedBody":
    "Es probable que el software de seguridad de este ordenador haya detenido la ventana de Openbot Infinite. Instala la última versión de Openbot Infinite y vuelve a iniciarlo. Si Openbot Infinite sigue sin abrirse, añade Openbot Infinite.exe como aplicación de confianza en tu software de seguridad. El Control inteligente de aplicaciones de Seguridad de Windows no tiene un ajuste para esto.\n\nTus datos locales no se restablecieron ni se sobrescribieron.",
  "startup.windowBlockedUpdatingBody":
    "Es probable que el software de seguridad de este ordenador haya detenido la ventana de Openbot Infinite. Openbot Infinite instala la última versión y luego se abre de nuevo.\n\nTus datos locales no se restablecieron ni se sobrescribieron.",
  "startup.recoveryWindowTitle": "Recuperación de Openbot Infinite",
  "startup.recoveryTitle": "Openbot Infinite no se abrió",
  "startup.recoveryBody": {
    one: "Openbot Infinite {version} se detuvo antes de abrirse, {count} vez seguida. Tus datos locales no se restablecieron ni se sobrescribieron.",
    other:
      "Openbot Infinite {version} se detuvo antes de abrirse, {count} veces seguidas. Tus datos locales no se restablecieron ni se sobrescribieron.",
  },
  "startup.recoveryHint":
    "Vuelve a intentarlo o instala la última versión que se abrió. Para obtener ayuda, exporta el diagnóstico y envía el archivo con tu informe.",
  "startup.recoveryHintLatest":
    "Openbot Infinite no encontró una versión anterior que pueda abrir tus datos. Vuelve a intentarlo o instala la última versión. Para obtener ayuda, exporta el diagnóstico y envía el archivo con tu informe.",
  "startup.recoveryHintDamagedData":
    "Los datos de Openbot Infinite en este ordenador están dañados. Otra versión de Openbot Infinite tampoco puede abrirlos. No elimines la carpeta de datos: ábrela y haz una copia. Después exporta el diagnóstico y envía el archivo con tu informe.",
  "startup.recoveryRetry": "Reintentar",
  "startup.recoveryPreviousVersion": "Descargar versión anterior",
  "startup.recoveryLatestVersion": "Descargar última versión",
  "startup.recoveryExportDiagnostics": "Exportar diagnóstico",
  "startup.recoveryOpenDataFolder": "Abrir carpeta de datos",
  "startup.recoveryQuit": "Salir",
  "startup.recoveryDiagnosticsSaved": "El archivo de diagnóstico se guardó.",
  "startup.recoveryActionFailed": "Openbot Infinite no pudo realizar esta acción.",
  "startup.databaseTitle": "Preparando tus datos",
  "startup.databaseBody": "Openbot Infinite se abrirá solo cuando termine.",
  "startup.databaseReading": "Leyendo tus datos",
  "startup.databaseReadAmount": "{read} de {total}",
  "startup.databaseUpdating": "Actualizando tus datos para esta versión",
  "startup.databaseChecking": "Comprobando si tus datos están dañados",
} as const satisfies PartialTranslation<typeof source>;
