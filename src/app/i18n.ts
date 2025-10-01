import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import headerEn from "./locales/en/header.json";
import appEn from "./locales/en/app.json";
import headerVi from "./locales/vi/header.json";
import appVi from "./locales/vi/app.json";

i18n.use(initReactI18next).init({
  resources: {
    en: { header: headerEn, app: appEn },
    vi: { header: headerVi, app: appVi },
  },
  lng: "vi",
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});
export default i18n;
