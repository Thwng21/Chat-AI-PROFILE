import { useEffect, useMemo, useState } from "react";
import { LanguageContext, localize } from "./language";
import { ui } from "./ui";

const STORAGE_KEY = "lang";

const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(() => (localStorage.getItem(STORAGE_KEY) === "en" ? "en" : "vi"));

  useEffect(() => {
    const { title, description } = localize(ui.meta, lang);
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang;
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang }), [lang]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export default LanguageProvider;
