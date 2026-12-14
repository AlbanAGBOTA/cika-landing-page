import { useState, useEffect } from "react";
import { translations } from "../i18n";
import { LanguageContext } from "./LanguageContext";

const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState(() => {
        const saved = localStorage.getItem("lang");
        return saved || "fr";
    });

    useEffect(() => {
        localStorage.setItem("lang", language);
    }, [language]);

    const value = {
  language,
  setLanguage,
  t: translations[language] || translations.fr,
};

    return (
        <LanguageContext.Provider value={value}>
            {children}
        </LanguageContext.Provider>
    );
};

export default LanguageProvider;