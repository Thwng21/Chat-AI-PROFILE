import { createContext, useContext } from "react";

export const LanguageContext = createContext({ lang: "vi", setLang: () => {} });

const cache = { vi: new WeakMap(), en: new WeakMap() };

// Nội dung cần dịch được viết dạng { vi: "...", en: "..." }.
// Hàm này duyệt dữ liệu và giữ lại đúng ngôn ngữ đang chọn, phần không cần dịch để nguyên.
export const localize = (value, lang) => {
  if (value === null || typeof value !== "object") return value;
  if ("vi" in value && "en" in value) return value[lang];
  if (cache[lang].has(value)) return cache[lang].get(value);
  const result = Array.isArray(value)
    ? value.map((item) => localize(item, lang))
    : Object.fromEntries(Object.entries(value).map(([key, item]) => [key, localize(item, lang)]));
  cache[lang].set(value, result);
  return result;
};

export const useLanguage = () => useContext(LanguageContext);

export const useText = (value) => localize(value, useLanguage().lang);
