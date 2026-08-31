import React from "react";
import { useLanguage } from "../../context/LanguageContext";

export const LanguageToggleButton: React.FC = () => {
  const { language, toggleLanguage } = useLanguage();

  return (
    <button
      onClick={toggleLanguage}
      className="relative flex items-center justify-center gap-2 text-gray-500 transition-colors rounded-full hover:text-gray-700 h-11 px-3 dark:bg-transparent dark:text-gray-400 dark:hover:text-white cursor-pointer"
    >
      <img
        src={language == "en" ? "/images/flags/english.svg" : "/images/flags/indonesia.svg"}
        alt={language == "en" ? "English" : "Indonesia"}
        className="w-6 h-6 rounded-full object-cover"
      />
    </button>
  );
};