"use client";

import { useTranslation } from "react-i18next";
import HeaderNav from "./header_nav";

interface HeaderProps {
  title:string
}

export default function Header({title}:HeaderProps) {
  const { t } = useTranslation("header");
  const displayTitle = typeof title === "string" &&  title.trim().length > 0 ? title : t("title")
  return <div className="container bg-gray-100">
    <header className="max-w-7xl mx-auto py-4  flex justify-between items-center">
    <h1 className='font-bold '>{displayTitle}</h1>
     <HeaderNav></HeaderNav>
     </header>
  </div>;
}
