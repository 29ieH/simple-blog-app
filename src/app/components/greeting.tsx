"use client";

import { useTranslation } from "react-i18next";

export default function Greeting(){
  const {t} = useTranslation("app");
  return <h1 className="text-gray-600">{t("description")}</h1>;
}
