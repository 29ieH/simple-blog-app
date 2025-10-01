import { useTranslation } from "react-i18next";

export default function HeaderNav()
{
    const { t,i18n } = useTranslation("header");
  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };
   const languages = Object.keys(
    t("languages", { returnObjects: true }) as Record<string, string>
  ) ?? ['vi'];
  return   <nav className="space-x-4">
              <a href="/a" className="hover:underline">
                {t("nav.home")}
              </a>
              <a href="/(dashboard)" className="hover:underline">
                {t("nav.about")}
              </a>
               <select
          value={i18n.language}
          onChange={(e) => changeLanguage(e.target.value)}
          className="ml-4 border rounded px-2 py-1"
        >
          {languages.map((lng) => (
            <option key={lng} value={lng}>
              {t(`languages.${lng}`)}
            </option>
          ))}
        </select>
  </nav>
}
