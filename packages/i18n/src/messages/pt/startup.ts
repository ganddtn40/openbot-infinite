import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/startup";

export const messages = {
  "startup.failedTitle": "Não foi possível iniciar o Openbot Infinite",
  "startup.failedBody":
    "{message}\n\nSeus dados locais não foram redefinidos nem sobrescritos. Consulte o guia de solução de problemas para ver as etapas de recuperação.",
  "startup.damagedDataBody":
    "Os dados do Openbot Infinite neste computador estão danificados, e o Openbot Infinite não consegue abri-los. Seus dados locais não foram redefinidos nem substituídos.\n\nNão exclua a pasta de dados do Openbot Infinite. Faça uma cópia dela antes de tentar novamente. Se o Openbot Infinite não abrir após várias tentativas, ele mostra uma janela de recuperação. Lá você pode exportar o diagnóstico e enviar o arquivo com seu relato.",
  "startup.archiveChangedTitle": "Arquivos do Openbot Infinite foram alterados",
  "startup.archiveChangedBody":
    "Outro programa alterou o arquivo app.asar do Openbot Infinite. O Openbot Infinite funciona agora, mas não vai abrir depois que você fechá-lo.\n\nPara reparar, instale o Openbot Infinite novamente. Seus dados locais são mantidos.",
  "startup.archiveChangedDownload": "Baixar Openbot Infinite",
  "startup.filesDamagedBody":
    "Alguns arquivos do Openbot Infinite estão danificados ou faltando.\n\nPara reparar, instale o Openbot Infinite novamente. Seus dados locais são mantidos.",
  "startup.newerDataUpdatingTitle": "Atualizando o Openbot Infinite",
  "startup.newerDataUpdatingBody":
    "Uma versão mais recente do Openbot Infinite salvou seus dados. O Openbot Infinite instala a versão mais recente e depois abre de novo.\n\nSeus dados locais não foram redefinidos nem substituídos.",
  "startup.newerDataTitle": "Instale o Openbot Infinite mais recente",
  "startup.newerDataBody":
    "Uma versão mais recente do Openbot Infinite salvou seus dados, e esta versão ({version}) não consegue abri-los. Instale a versão mais recente para abrir seus dados.\n\nSeus dados locais não foram redefinidos nem substituídos.",
  "startup.newerDataDownload": "Baixar Openbot Infinite",
  "startup.newerDataGuide": "Abrir guia",
  "startup.newerDataQuit": "Sair",
  "startup.newerDataLoopTitle": "A versão mais recente do Openbot Infinite não abriu",
  "startup.newerDataLoopBody":
    "Uma versão mais recente do Openbot Infinite salvou seus dados, e esta versão ({version}) não consegue abri-los. O Openbot Infinite {loopVersion} parou antes de abrir várias vezes seguidas, então ele não será instalado de novo.\n\nInstale uma versão mais recente que a {loopVersion} quando houver uma disponível. Para obter ajuda, abra o guia.\n\nSeus dados locais não foram redefinidos nem substituídos.",
  "startup.missingDataTitle": "O Openbot Infinite não encontra seus agentes e chats",
  "startup.missingDataBody":
    "Este computador tem pastas de agentes de um uso anterior do Openbot Infinite, mas o arquivo de dados do Openbot Infinite está ausente. Se você continuar, o Openbot Infinite será iniciado sem agentes e sem chats. As pastas dos agentes permanecem.\n\nSe você tiver um backup, saia do Openbot Infinite e restaure primeiro a pasta de dados do Openbot Infinite.",
  "startup.missingDataStart": "Iniciar vazio",
  "startup.newerDataReleases": "Ver versões",
  "startup.windowBlockedTitle": "O Openbot Infinite não conseguiu abrir a janela",
  "startup.windowBlockedBody":
    "Um software de segurança neste computador provavelmente parou a janela do Openbot Infinite. Instale a versão mais recente do Openbot Infinite e abra-o de novo. Se o Openbot Infinite ainda não abrir, adicione o Openbot Infinite.exe como aplicativo confiável no seu software de segurança. O Controle Inteligente de Aplicativos da Segurança do Windows não tem uma configuração para isso.\n\nSeus dados locais não foram redefinidos nem substituídos.",
  "startup.windowBlockedUpdatingBody":
    "Um software de segurança neste computador provavelmente parou a janela do Openbot Infinite. O Openbot Infinite instala a versão mais recente e depois abre de novo.\n\nSeus dados locais não foram redefinidos nem substituídos.",
  "startup.recoveryWindowTitle": "Recuperação do Openbot Infinite",
  "startup.recoveryTitle": "O Openbot Infinite não abriu",
  "startup.recoveryBody": {
    one: "O Openbot Infinite {version} parou antes de abrir, {count} vez seguida. Seus dados locais não foram redefinidos nem substituídos.",
    other:
      "O Openbot Infinite {version} parou antes de abrir, {count} vezes seguidas. Seus dados locais não foram redefinidos nem substituídos.",
  },
  "startup.recoveryHint":
    "Tente novamente ou instale a última versão que abriu. Para obter ajuda, exporte o diagnóstico e envie o arquivo com seu relato.",
  "startup.recoveryHintLatest":
    "O Openbot Infinite não encontrou uma versão anterior que consiga abrir seus dados. Tente novamente ou instale a versão mais recente. Para obter ajuda, exporte o diagnóstico e envie o arquivo com seu relato.",
  "startup.recoveryHintDamagedData":
    "Os dados do Openbot Infinite neste computador estão danificados. Outra versão do Openbot Infinite também não consegue abri-los. Não exclua a pasta de dados: abra-a e faça uma cópia. Depois exporte o diagnóstico e envie o arquivo com seu relato.",
  "startup.recoveryRetry": "Tentar de novo",
  "startup.recoveryPreviousVersion": "Baixar versão anterior",
  "startup.recoveryLatestVersion": "Baixar versão mais recente",
  "startup.recoveryExportDiagnostics": "Exportar diagnóstico",
  "startup.recoveryOpenDataFolder": "Abrir pasta de dados",
  "startup.recoveryQuit": "Sair",
  "startup.recoveryDiagnosticsSaved": "O arquivo de diagnóstico foi salvo.",
  "startup.recoveryActionFailed": "O Openbot Infinite não conseguiu fazer esta ação.",
  "startup.databaseTitle": "Preparando seus dados",
  "startup.databaseBody": "O Openbot Infinite abre sozinho quando terminar.",
  "startup.databaseReading": "Lendo seus dados",
  "startup.databaseReadAmount": "{read} de {total}",
  "startup.databaseUpdating": "Atualizando seus dados para esta versão",
  "startup.databaseChecking": "Verificando se há danos nos seus dados",
} as const satisfies PartialTranslation<typeof source>;
