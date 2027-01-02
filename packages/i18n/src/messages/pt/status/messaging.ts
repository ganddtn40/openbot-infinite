import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/messaging";

export const messages = {
  "status.messaging.working": "Cuidando disso…",
  "status.messaging.queued": "Aguardando o fim de uma solicitação anterior. A resposta chegará aqui.",
  "status.messaging.busy": "Há muitas solicitações em espera. Tente de novo mais tarde.",
  "status.messaging.requestRefused":
    "Uma mensagem de {name} não chegou ao agente porque havia muitas solicitações na fila. Envie de novo quando o agente estiver livre.",
  "status.messaging.failed":
    "O Openbot Infinite não conseguiu concluir esta solicitação. O anfitrião do Openbot Infinite tem os detalhes.",
  "status.messaging.stalled":
    "O agente não mostrou progresso por muito tempo, então o Openbot Infinite encerrou esta solicitação. Envie a mensagem de novo.",
  "status.messaging.noAnswer": "O Openbot Infinite terminou sem uma resposta escrita.",
  "status.messaging.answerNotPosted":
    "O agente terminou, mas o Openbot Infinite não conseguiu confirmar que a resposta foi publicada aqui. Se você não a vir, envie sua mensagem de novo.",
  "status.messaging.answerNotConfirmed":
    "O Openbot Infinite não conseguiu confirmar que esta resposta foi publicada, então a pessoa pode não tê-la recebido.",
  "status.messaging.noAgent":
    "Nenhum agente pode responder aqui ainda. Adicione o Slack Orchestrator no Openbot Infinite.",
  "status.messaging.delegated": "Um colega de equipe está cuidando disso. A resposta chega aqui.",
  "status.messaging.delegatedBehindOtherWork":
    "Um colega vai começar assim que terminar o trabalho atual. A resposta chegará aqui.",
  "status.messaging.delegatedTo": "O colega {agent} está trabalhando nisso. A resposta chegará aqui.",
  "status.messaging.delegatedToBusy":
    "O colega {agent} vai começar assim que terminar o trabalho atual. A resposta chegará aqui.",
  "status.messaging.stopped": "Parou.",
  "status.messaging.stop": "Parar",
  "status.messaging.approvalTitle": "O Openbot Infinite precisa de aprovação para continuar.",
  "status.messaging.approvalTitleTeammate": "O colega {agent} pede aprovação para continuar.",
  "status.messaging.approvalCommand": "Rodar um comando",
  "status.messaging.approvalFileChange": "Modificar arquivos",
  "status.messaging.approvalPermissions": "Pedir mais permissões",
  "status.messaging.approve": "Aprovar",
  "status.messaging.deny": "Recusar",
  "status.messaging.approvedBy": "{user} aprovou.",
  "status.messaging.deniedBy": "{user} recusou.",
  "status.messaging.answeredOnHost": "Respondido no anfitrião do Openbot Infinite.",
  "status.messaging.requestInactive": "Esta solicitação já não está ativa.",
  "status.messaging.onlyRequester": "Só {user} pode fazer isso. O anfitrião do Openbot Infinite também pode responder.",
  "status.messaging.hostOnly": "Só o anfitrião do Openbot Infinite pode responder a esta solicitação.",
  "status.messaging.approvalTooLong":
    "Esta solicitação é longa demais para aparecer aqui. Leia tudo no Openbot Infinite, no anfitrião do Openbot Infinite, para permitir.",
  "status.messaging.filesSkipped": "Alguns arquivos ficaram de fora: {names}.",
  "status.messaging.orchestratorName": "Slack Orchestrator",
  "status.messaging.orchestratorTitle": "Responde pelo Slack e consulta a equipe",
  "status.messaging.discordNoAgent":
    "Nenhum agente pode responder aqui ainda. Adicione o Orquestrador do Discord no Openbot Infinite.",
  "status.messaging.discordOrchestratorName": "Orquestrador do Discord",
  "status.messaging.discordOrchestratorTitle": "Responde no Discord e consulta a equipe",
  "status.messaging.integrationsSection": "Integrações",
  "status.messaging.signInReceived": "O Openbot Infinite recebeu a instalação do Slack. Pode fechar esta aba.",
  "status.messaging.signInUnknown":
    "O Openbot Infinite não iniciou esta instalação do Slack. Inicie-a de novo no Openbot Infinite.",
  "status.messaging.telegramNoAgent":
    "Nenhum agente pode responder aqui ainda. No Openbot Infinite, abra Loja > Apps > Telegram e clique em Adicionar agente.",
  "status.messaging.telegramLinked":
    "O Openbot Infinite está conectado a este chat. Mencione {bot} ou responda a uma mensagem do Openbot Infinite para falar com os agentes.",
  "status.messaging.telegramNotLinked":
    "O Openbot Infinite não está conectado a este chat. Para conectá-lo, abra o app Openbot Infinite, vá em Loja → Apps → Telegram. No computador, selecione primeiro “Conectar Telegram”, ou “Vincular um chat” se você já tem chats vinculados. Depois, selecione “Adicionar a um grupo” ou “Abrir um chat direto”.",
  "status.messaging.telegramLinkTaken":
    "Outra conta do Openbot Infinite está conectada a este chat. Para conectá-lo ao seu Openbot Infinite, primeiro desconecte-o na outra conta: Loja → Apps → Telegram → “Desconectar”.",
  "status.messaging.telegramLinkLimit":
    "Este servidor do Openbot Infinite tem o número máximo de chats do Telegram. Para conectar este chat, desconecte outro chat no Openbot Infinite: Loja → Apps → Telegram.",
  "status.messaging.telegramLinkExpired":
    "Este link expirou ou já foi usado. No Openbot Infinite, vá em Loja → Apps → Telegram. No computador, selecione primeiro “Conectar Telegram”, ou “Vincular um chat” se você já tem chats vinculados. Depois, selecione de novo “Abrir um chat direto” ou “Adicionar a um grupo”.",
  "status.messaging.telegramLinkFailed":
    "O Openbot Infinite não conseguiu conectar este chat. Aguarde alguns minutos. Depois, no Openbot Infinite, vá em Loja → Apps → Telegram. No computador, selecione primeiro “Conectar Telegram”, ou “Vincular um chat” se você já tem chats vinculados. Em seguida, selecione de novo “Adicionar a um grupo” ou “Abrir um chat direto”.",
  "status.messaging.telegramLinkRefusedGroup":
    "O Openbot Infinite não conseguiu conectar este grupo. Causas possíveis: o link expirou, o servidor do Openbot Infinite tem o número máximo de chats ou outra conta do Openbot Infinite está conectada a este grupo. No Openbot Infinite, vá em Loja → Apps → Telegram. No computador, selecione primeiro “Conectar Telegram”, ou “Vincular um chat” se você já tem chats vinculados. Depois, selecione de novo “Adicionar a um grupo”.",
  "status.messaging.telegramOrchestratorName": "Orquestrador do Telegram",
  "status.messaging.telegramOrchestratorTitle": "Responde no Telegram e consulta a equipe",
  "status.messaging.whatsappGroupFailed": "Não consegui concluir sua solicitação.",
  "status.messaging.whatsappNoAgent":
    "Nenhum agente pode responder aqui ainda. No Openbot Infinite, abra Loja > Apps > WhatsApp e adicione o Orquestrador do WhatsApp.",
  "status.messaging.whatsappApprovalMenu": "Responda 1 para aprovar ou 2 para recusar.",
  "status.messaging.whatsappDenyMenu": "Responda 2 para recusar.",
  "status.messaging.whatsappStopMenu": "Responda “stop” para parar.",
  "status.messaging.whatsappQuotedMedia": "Anexo",
  "status.messaging.whatsappPairingCode":
    "Este número só responde a pessoas que o dono permitiu. Passe este código ao dono: {code}",
  "status.messaging.whatsappPairingApproved": "Agora você pode enviar solicitações para este número.",
  "status.messaging.whatsappOwnChat": "Mensagem para você mesmo",
  "status.messaging.whatsappWelcomeOwn":
    "👋 *O Openbot Infinite está conectado*\n\nEscreva aqui para pedir aos seus agentes. O WhatsApp Orchestrator responde ou passa o trabalho para o agente certo.\n\nEnvie *stop* para parar um pedido.",
  "status.messaging.whatsappWelcomeDedicated":
    "👋 *O Openbot Infinite está conectado*\n\nAs pessoas que você permitir no Openbot Infinite já podem escrever para este número. Uma pessoa nova recebe um código: aprove-o no Openbot Infinite, em Pedidos.\n\nEnvie *stop* para parar um pedido.",
  "status.messaging.whatsappOtherOpenBot":
    "Outro Openbot Infinite está conectado a este número do WhatsApp, então você pode receber duas respostas. Para corrigir, abra Dispositivos conectados no WhatsApp do seu celular e desconecte o Openbot Infinite que você não usa.",
  "status.messaging.whatsappPaused":
    "O Openbot Infinite parou de responder aqui por 10 minutos: chegaram mensagens demais em pouco tempo. Se outro Openbot Infinite estiver conectado a este número, abra Dispositivos conectados no WhatsApp do seu celular e desconecte o Openbot Infinite que você não usa.",
  "status.messaging.whatsappNotDelivered": "O WhatsApp não aceitou esta resposta, então a pessoa não a recebeu.",
  "status.messaging.whatsappPartlyDelivered":
    "O WhatsApp não aceitou toda esta resposta, então a pessoa recebeu só uma parte.",
  "status.messaging.whatsappOrchestratorName": "Orquestrador do WhatsApp",
  "status.messaging.whatsappOrchestratorTitle": "Responde no WhatsApp e consulta a equipe",
} as const satisfies PartialTranslation<typeof source>;
