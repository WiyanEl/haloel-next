"use client";

import { createContext, useContext, ReactNode } from "react";
import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";

type Language = "id" | "en";

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
}

const LanguageContext = createContext({} as LanguageContextType);

export const LanguageProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const locale = useLocale() as Language;

  const router = useRouter();
  const pathname = usePathname();

  const toggleLanguage = () => {
    const nextLocale = locale === "id" ? "en" : "id";

    router.replace(pathname, {
      locale: nextLocale,
    });
  };

  return (
    <LanguageContext.Provider
      value={{
        language: locale,
        toggleLanguage,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);