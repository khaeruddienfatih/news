import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadPlusJakartaSans } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadPoppins } from "@remotion/google-fonts/Poppins";
import type { FontKey } from "./types";

const options = { weights: ["600" as const, "800" as const], subsets: ["latin" as const] };

/** Hanya font yang dipilih di props yang benar-benar dimuat. */
export const getFontFamily = (key: FontKey): string => {
  switch (key) {
    case "Montserrat":
      return loadMontserrat("normal", options).fontFamily;
    case "PlusJakartaSans":
      return loadPlusJakartaSans("normal", options).fontFamily;
    case "Poppins":
    default:
      return loadPoppins("normal", options).fontFamily;
  }
};
