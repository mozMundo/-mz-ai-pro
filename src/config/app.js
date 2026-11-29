import { APP_SETTINGS } from "../../../config.js";

export const APP_CONFIG = {
  name: APP_SETTINGS?.name || "MZ AI PRO",
  apiBaseUrl: APP_SETTINGS?.apiBaseUrl || "",
  version: "1.0.0",
  language: "pt",
  currency: "MT",
  freeTokens: 5
};
