import dark_01_neutral from "./assets/mascot/dark_01_neutral.png";
import dark_02_angry from "./assets/mascot/dark_02_angry.png";
import dark_03_sleepy from "./assets/mascot/dark_03_sleepy.png";
import dark_04_sparkle from "./assets/mascot/dark_04_sparkle.png";
import dark_05_love from "./assets/mascot/dark_05_love.png";
import dark_06_crying from "./assets/mascot/dark_06_crying.png";
import dark_07_surprised from "./assets/mascot/dark_07_surprised.png";
import dark_08_dizzy from "./assets/mascot/dark_08_dizzy.png";
import dark_09_annoyed from "./assets/mascot/dark_09_annoyed.png";
import dark_10_blushing from "./assets/mascot/dark_10_blushing.png";
import dark_11_mischievous from "./assets/mascot/dark_11_mischievous.png";
import dark_12_bored from "./assets/mascot/dark_12_bored.png";
import dark_13_confused from "./assets/mascot/dark_13_confused.png";
import dark_14_shocked from "./assets/mascot/dark_14_shocked.png";
import dark_15_squinting from "./assets/mascot/dark_15_squinting.png";
import dark_16_villain from "./assets/mascot/dark_16_villain.png";
import light_01_neutral from "./assets/mascot/light_01_neutral.png";
import light_02_angry from "./assets/mascot/light_02_angry.png";
import light_03_sleepy from "./assets/mascot/light_03_sleepy.png";
import light_04_sparkle from "./assets/mascot/light_04_sparkle.png";
import light_05_love from "./assets/mascot/light_05_love.png";
import light_06_crying from "./assets/mascot/light_06_crying.png";
import light_07_surprised from "./assets/mascot/light_07_surprised.png";
import light_08_dizzy from "./assets/mascot/light_08_dizzy.png";
import light_09_annoyed from "./assets/mascot/light_09_annoyed.png";
import light_10_blushing from "./assets/mascot/light_10_blushing.png";
import light_11_mischievous from "./assets/mascot/light_11_mischievous.png";
import light_12_bored from "./assets/mascot/light_12_bored.png";
import light_13_confused from "./assets/mascot/light_13_confused.png";
import light_14_shocked from "./assets/mascot/light_14_shocked.png";
import light_15_squinting from "./assets/mascot/light_15_squinting.png";
import light_16_villain from "./assets/mascot/light_16_villain.png";

export const MASCOT_EXPRESSIONS = [
  "neutral",
  "angry",
  "sleepy",
  "sparkle",
  "love",
  "crying",
  "surprised",
  "dizzy",
  "annoyed",
  "blushing",
  "mischievous",
  "bored",
  "confused",
  "shocked",
  "squinting",
  "villain",
] as const;

export type MascotExpression = (typeof MASCOT_EXPRESSIONS)[number];
export type MascotTheme = "dark" | "light";

const MASCOT_SOURCES: Readonly<Record<MascotExpression, { readonly dark: string; readonly light: string }>> = {
  neutral: { dark: dark_01_neutral, light: light_01_neutral },
  angry: { dark: dark_02_angry, light: light_02_angry },
  sleepy: { dark: dark_03_sleepy, light: light_03_sleepy },
  sparkle: { dark: dark_04_sparkle, light: light_04_sparkle },
  love: { dark: dark_05_love, light: light_05_love },
  crying: { dark: dark_06_crying, light: light_06_crying },
  surprised: { dark: dark_07_surprised, light: light_07_surprised },
  dizzy: { dark: dark_08_dizzy, light: light_08_dizzy },
  annoyed: { dark: dark_09_annoyed, light: light_09_annoyed },
  blushing: { dark: dark_10_blushing, light: light_10_blushing },
  mischievous: { dark: dark_11_mischievous, light: light_11_mischievous },
  bored: { dark: dark_12_bored, light: light_12_bored },
  confused: { dark: dark_13_confused, light: light_13_confused },
  shocked: { dark: dark_14_shocked, light: light_14_shocked },
  squinting: { dark: dark_15_squinting, light: light_15_squinting },
  villain: { dark: dark_16_villain, light: light_16_villain },
};

export function mascotSources(expression: MascotExpression = "neutral"): {
  readonly dark: string;
  readonly light: string;
} {
  return MASCOT_SOURCES[expression] ?? MASCOT_SOURCES.neutral;
}
