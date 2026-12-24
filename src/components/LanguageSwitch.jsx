import { useLanguage } from "../i18n/language";

const languages = [
  { code: "vi", short: "VI", name: "Tiếng Việt" },
  { code: "en", short: "EN", name: "English" },
];

const LanguageSwitch = ({ label }) => {
  const { lang, setLang } = useLanguage();
  return (
    <div role="group" aria-label={label} className="relative flex rounded-full bg-subtle p-1">
      <span
        aria-hidden="true"
        className={`absolute inset-y-1 left-1 w-10 rounded-full bg-ink transition-transform duration-300 ease-out ${
          lang === "en" ? "translate-x-10" : ""
        }`}
      />
      {languages.map(({ code, short, name }) => (
        <button
          key={code}
          type="button"
          lang={code}
          title={name}
          aria-label={name}
          aria-pressed={lang === code}
          onClick={() => setLang(code)}
          className={`relative h-9 w-10 rounded-full text-sm font-semibold transition-colors duration-300 ${
            lang === code ? "text-canvas" : "text-muted hover:text-ink"
          }`}
        >
          {short}
        </button>
      ))}
    </div>
  );
};

export default LanguageSwitch;
