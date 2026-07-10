import React from "react";
import { useLanguage } from "../../context/LanguageContext";

export const LanguageToggleButton: React.FC = () => {
  const { language, toggleLanguage } = useLanguage();

  return (
    <button
      onClick={toggleLanguage}
      className="relative flex items-center justify-center gap-1 text-gray-500 transition-colors rounded-full hover:text-gray-700 h-11 px-3 dark:bg-transparent dark:text-gray-400 dark:hover:text-white cursor-pointer"
    >
      <svg
        width="25"
        height="25"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM4.07 11C4.22 9.57 4.79 8.25 5.67 7.19H8.25C8.08 8.11 7.98 9.04 7.95 10H4.07V11ZM4.07 13H7.95C7.98 13.96 8.08 14.89 8.25 15.81H5.67C4.79 14.75 4.22 13.43 4.07 12V13ZM6.99 17.81H8.7C9.04 18.93 9.52 19.94 10.13 20.79C8.89 20.46 7.8 19.77 6.99 18.81ZM8.7 6.19H6.99C7.8 5.23 8.89 4.54 10.13 4.21C9.52 5.06 9.04 6.07 8.7 7.19V6.19ZM13.87 20.79C14.48 19.94 14.96 18.93 15.3 17.81H17.01C16.2 18.77 15.11 19.46 13.87 20.79ZM15.75 15.81C15.92 14.89 16.02 13.96 16.05 13H19.93C19.78 14.43 19.21 15.75 18.33 16.81H15.75V15.81ZM16.05 11C16.02 10.04 15.92 9.11 15.75 8.19H18.33C19.21 9.25 19.78 10.57 19.93 12H16.05V11ZM17.01 6.19H15.3C14.96 5.07 14.48 4.06 13.87 3.21C15.11 3.54 16.2 4.23 17.01 5.19V6.19ZM12 4.85C12.57 5.62 13.06 6.81 13.39 8.19H10.61C10.94 6.81 11.43 5.62 12 4.85ZM10.27 10H13.73C13.76 10.65 13.78 11.32 13.78 12C13.78 12.68 13.76 13.35 13.73 14H10.27C10.24 13.35 10.22 12.68 10.22 12C10.22 11.32 10.24 10.65 10.27 10ZM12 19.15C11.43 18.38 10.94 17.19 10.61 15.81H13.39C13.06 17.19 12.57 18.38 12 19.15Z"
          fill="currentColor"
        />
      </svg>

      <span className="text-sm font-medium">
        {language === "id" ? "ID" : "EN"}
      </span>
    </button>
  );
};