'use client';
import Greeting from './components/greeting';
import './i18n';

import { useTranslation } from "react-i18next";

export default function Home() {
  const { t } = useTranslation("app");
  return (
    <div className='flex justify-center min-h-screen'>
      <div className='mt-30'>
        <p className='font-bold text-2xl text-gray-800'>{t("welcome")}</p>
        <Greeting></Greeting>
      </div>
    </div>
  );
}
