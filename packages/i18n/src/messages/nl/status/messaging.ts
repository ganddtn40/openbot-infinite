import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/messaging";

export const messages = {
  "status.messaging.working": "Mee bezig…",
  "status.messaging.queued": "Even wachten tot een eerder verzoek klaar is. Het antwoord komt hier.",
  "status.messaging.busy": "Er wachten te veel verzoeken. Probeer het later opnieuw.",
  "status.messaging.requestRefused":
    "Een bericht van {name} heeft de agent niet bereikt, omdat er te veel verzoeken wachtten. Stuur het opnieuw als de agent vrij is.",
  "status.messaging.failed":
    "Openbot Infinite kon dit verzoek niet afronden. De Openbot Infinite-host heeft de details.",
  "status.messaging.stalled":
    "De agent liet lange tijd geen voortgang zien, dus Openbot Infinite heeft dit verzoek beëindigd. Stuur het bericht opnieuw.",
  "status.messaging.noAnswer": "Openbot Infinite is klaar zonder geschreven antwoord.",
  "status.messaging.answerNotPosted":
    "De agent is klaar, maar Openbot Infinite kon niet bevestigen dat het antwoord hier is geplaatst. Zie je het niet, stuur je bericht dan opnieuw.",
  "status.messaging.answerNotConfirmed":
    "Openbot Infinite kon niet bevestigen dat dit antwoord is geplaatst, dus de persoon heeft het misschien niet gekregen.",
  "status.messaging.noAgent":
    "Er kan hier nog geen agent antwoorden. Voeg de Slack-orchestrator toe in Openbot Infinite.",
  "status.messaging.delegated": "Een teamgenoot is ermee bezig. Het antwoord komt hier.",
  "status.messaging.delegatedBehindOtherWork":
    "Een teamgenoot begint eraan zodra het huidige werk klaar is. Het antwoord komt hier.",
  "status.messaging.delegatedTo": "Teamgenoot {agent} is ermee bezig. Het antwoord komt hier.",
  "status.messaging.delegatedToBusy":
    "Teamgenoot {agent} begint eraan zodra het huidige werk klaar is. Het antwoord komt hier.",
  "status.messaging.stopped": "Gestopt.",
  "status.messaging.stop": "Stop",
  "status.messaging.approvalTitle": "Openbot Infinite vraagt om goedkeuring om door te gaan.",
  "status.messaging.approvalTitleTeammate": "Teamgenoot {agent} vraagt om goedkeuring om door te gaan.",
  "status.messaging.approvalCommand": "Een opdracht uitvoeren",
  "status.messaging.approvalFileChange": "Bestanden wijzigen",
  "status.messaging.approvalPermissions": "Meer machtigingen krijgen",
  "status.messaging.approve": "Goedkeuren",
  "status.messaging.deny": "Weigeren",
  "status.messaging.approvedBy": "Goedgekeurd door {user}.",
  "status.messaging.deniedBy": "Geweigerd door {user}.",
  "status.messaging.answeredOnHost": "Beantwoord op de Openbot Infinite-host.",
  "status.messaging.requestInactive": "Dit verzoek is niet meer actief.",
  "status.messaging.onlyRequester": "Alleen {user} kan dit doen. De Openbot Infinite-host kan ook antwoorden.",
  "status.messaging.hostOnly": "Alleen de Openbot Infinite-host kan dit verzoek beantwoorden.",
  "status.messaging.approvalTooLong":
    "Dit verzoek is te lang om hier te tonen. Lees het helemaal in Openbot Infinite, op de Openbot Infinite-host, om het toe te staan.",
  "status.messaging.filesSkipped": "Sommige bestanden zijn niet verstuurd: {names}.",
  "status.messaging.orchestratorName": "Slack-orchestrator",
  "status.messaging.orchestratorTitle": "Antwoordt in Slack en vraagt het team",
  "status.messaging.discordNoAgent":
    "Er kan hier nog geen agent antwoorden. Voeg de Discord-orchestrator toe in Openbot Infinite.",
  "status.messaging.discordOrchestratorName": "Discord-orchestrator",
  "status.messaging.discordOrchestratorTitle": "Antwoordt in Discord en vraagt het team",
  "status.messaging.integrationsSection": "Integraties",
  "status.messaging.signInReceived":
    "Openbot Infinite heeft de Slack-installatie ontvangen. Je kunt dit tabblad sluiten.",
  "status.messaging.signInUnknown":
    "Openbot Infinite heeft deze Slack-installatie niet gestart. Start hem opnieuw in Openbot Infinite.",
  "status.messaging.telegramNoAgent":
    "Er kan hier nog geen agent antwoorden. Open in Openbot Infinite Marktplaats > Apps > Telegram en klik op Agent toevoegen.",
  "status.messaging.telegramLinked":
    "Openbot Infinite is verbonden met deze chat. Noem {bot} of reageer op een bericht van Openbot Infinite om de agents iets te vragen.",
  "status.messaging.telegramNotLinked":
    "Openbot Infinite is niet verbonden met deze chat. Open de Openbot Infinite-app, ga naar Marktplaats → Apps → Telegram. Kies op een computer eerst 'Verbind Telegram', of 'Koppel een chat' als je al gekoppelde chats hebt. Kies daarna 'Toevoegen aan een groep' of 'Open een directe chat' om te verbinden.",
  "status.messaging.telegramLinkTaken":
    "Een ander Openbot Infinite-account is verbonden met deze chat. Om hem met jouw Openbot Infinite te verbinden, verbreek je eerst de verbinding in het andere account: Marktplaats → Apps → Telegram → 'Verbreken'.",
  "status.messaging.telegramLinkLimit":
    "Deze Openbot Infinite-server heeft het maximale aantal Telegram-chats. Om deze chat te verbinden, verbreek je in Openbot Infinite de verbinding met een andere chat: Marktplaats → Apps → Telegram.",
  "status.messaging.telegramLinkExpired":
    "Deze link is verlopen of al gebruikt. Ga in Openbot Infinite naar Marktplaats → Apps → Telegram. Kies op een computer eerst 'Verbind Telegram', of 'Koppel een chat' als je al gekoppelde chats hebt. Kies daarna opnieuw 'Open een directe chat' of 'Toevoegen aan een groep'.",
  "status.messaging.telegramLinkFailed":
    "Openbot Infinite kon deze chat niet verbinden. Wacht een paar minuten. Ga dan in Openbot Infinite naar Marktplaats → Apps → Telegram. Kies op een computer eerst 'Verbind Telegram', of 'Koppel een chat' als je al gekoppelde chats hebt. Kies vervolgens opnieuw 'Toevoegen aan een groep' of 'Open een directe chat'.",
  "status.messaging.telegramLinkRefusedGroup":
    "Openbot Infinite kon deze groep niet verbinden. Mogelijke oorzaken: de link is verlopen, de Openbot Infinite-server heeft het maximale aantal chats, of een ander Openbot Infinite-account is verbonden met deze groep. Ga in Openbot Infinite naar Marktplaats → Apps → Telegram. Kies op een computer eerst 'Verbind Telegram', of 'Koppel een chat' als je al gekoppelde chats hebt. Kies daarna opnieuw 'Toevoegen aan een groep'.",
  "status.messaging.telegramOrchestratorName": "Telegram-orchestrator",
  "status.messaging.telegramOrchestratorTitle": "Antwoordt in Telegram en vraagt het team",
  "status.messaging.whatsappGroupFailed": "Ik kon je verzoek niet voltooien.",
  "status.messaging.whatsappNoAgent":
    "Er kan hier nog geen agent antwoorden. Open in Openbot Infinite Marktplaats > Apps > WhatsApp en voeg de WhatsApp Orchestrator toe.",
  "status.messaging.whatsappApprovalMenu": "Antwoord 1 om goed te keuren of 2 om te weigeren.",
  "status.messaging.whatsappDenyMenu": "Antwoord 2 om te weigeren.",
  "status.messaging.whatsappStopMenu": "Antwoord “stop” om te stoppen.",
  "status.messaging.whatsappQuotedMedia": "Bijlage",
  "status.messaging.whatsappPairingCode":
    "Dit nummer antwoordt alleen mensen die de eigenaar heeft toegestaan. Geef de eigenaar deze code: {code}",
  "status.messaging.whatsappPairingApproved": "Je kunt nu verzoeken naar dit nummer sturen.",
  "status.messaging.whatsappOwnChat": "Bericht aan jezelf",
  "status.messaging.whatsappWelcomeOwn":
    "👋 *Openbot Infinite is verbonden*\n\nSchrijf hier om je agents iets te vragen. De WhatsApp Orchestrator antwoordt, of geeft het werk aan de juiste agent.\n\nStuur *stop* om een verzoek te stoppen.",
  "status.messaging.whatsappWelcomeDedicated":
    "👋 *Openbot Infinite is verbonden*\n\nDe mensen die je in Openbot Infinite toestaat, kunnen nu naar dit nummer schrijven. Een nieuw persoon krijgt een code: keur die goed in Openbot Infinite onder Verzoeken.\n\nStuur *stop* om een verzoek te stoppen.",
  "status.messaging.whatsappOtherOpenBot":
    "Er is nog een Openbot Infinite aan dit WhatsApp-nummer gekoppeld, dus je kunt twee antwoorden krijgen. Open om dit op te lossen Gekoppelde apparaten in WhatsApp op je telefoon en log uit bij de Openbot Infinite die je niet gebruikt.",
  "status.messaging.whatsappPaused":
    "Openbot Infinite antwoordt hier 10 minuten niet: er kwamen te veel berichten in korte tijd. Als er nog een Openbot Infinite aan dit nummer is gekoppeld, open dan Gekoppelde apparaten in WhatsApp op je telefoon en log uit bij de Openbot Infinite die je niet gebruikt.",
  "status.messaging.whatsappNotDelivered":
    "WhatsApp heeft dit antwoord niet geaccepteerd, dus de persoon heeft het niet ontvangen.",
  "status.messaging.whatsappPartlyDelivered":
    "WhatsApp heeft dit antwoord niet volledig geaccepteerd, dus de persoon heeft maar een deel ontvangen.",
  "status.messaging.whatsappOrchestratorName": "WhatsApp-orchestrator",
  "status.messaging.whatsappOrchestratorTitle": "Antwoordt in WhatsApp en vraagt het team",
} as const satisfies PartialTranslation<typeof source>;
