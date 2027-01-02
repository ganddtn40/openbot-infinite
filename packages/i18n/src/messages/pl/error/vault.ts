import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/vault";

export const messages = {
  "error.vault.closed":
    "Openbot Infinite nie może odczytać Sejfu. W sekcji Ustawienia serwera > Sejf znajdziesz informację, co zrobić.",
} as const satisfies PartialTranslation<typeof source>;
