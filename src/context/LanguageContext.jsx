// import { createContext, useContext, useState, useEffect } from "react";
// import { translations } from "../i18n";

// const LanguageContext = createContext();

// export const LanguageProvider = ({ children }) => {
// //   const [language, setLanguage] = useState("fr");
// const [language, setLanguage] = useState(() => {
//   const saved = localStorage.getItem("lang");
//   return saved || "fr";
// });

//   // Sauvegarde dans localStorage
// //   useEffect(() => {
// //     const saved = localStorage.getItem("lang");
// //     if (saved) setLanguage(saved);
// //   }, []);

//   useEffect(() => {
//     localStorage.setItem("lang", language);
//   }, [language]);

//   const value = {
//     language,
//     setLanguage,
//     t: translations[language],
//   };

//   return (
//     <LanguageContext.Provider value={value}>
//       {children}
//     </LanguageContext.Provider>
//   );
// };

// // Hook custom pour utiliser la langue facilement
// export const useLanguage = () => useContext(LanguageContext);


import { createContext } from "react";

export const LanguageContext = createContext(null);