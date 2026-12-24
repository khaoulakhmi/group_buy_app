import "intl-pluralrules";

import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { getLocales } from "expo-localization";

import ar from "./locales/ar.json";
import fr from "./locales/fr.json";
import en from "./locales/en.json";

export const supportedLanguages = ["ar", "fr", "en"] as const;

export type SupportedLanguage =
  (typeof supportedLanguages)[number];

export const defaultLanguage: SupportedLanguage = "ar";

const resources = {
  ar: { translation: ar },
  fr: { translation: fr },
  en: { translation: en },
};

const deviceLanguage = getLocales()
  .map((locale) => locale.languageCode)
  .find((language) =>
    supportedLanguages.some(
      (supported) => supported === language
    )
  );

void i18n.use(initReactI18next).init({
  resources,
  lng: deviceLanguage ?? defaultLanguage,
  fallbackLng: defaultLanguage,
  supportedLngs: [...supportedLanguages],

  interpolation: {
    escapeValue: false,
  },

  react: {
    useSuspense: false,
  },
});

export default i18n;