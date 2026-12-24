import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion as Motion, useScroll } from "framer-motion";
import { LuMenu, LuMoon, LuSun, LuX } from "react-icons/lu";
import { useTheme } from "../context/ThemeContext";
import { useText } from "../i18n/language";
import { ui } from "../i18n/ui";
import LanguageSwitch from "./LanguageSwitch";
import MusicButton from "./MusicButton";

const links = [
  { to: "/#du-an", key: "projects" },
  { to: "/#ky-nang", key: "skills" },
  { to: "/#gioi-thieu", key: "about" },
  { to: "/#hanh-trinh", key: "journey" },
  { to: "/#hoat-dong", key: "activities" },
  { to: "/chat", key: "chat" },
  { to: "/about", key: "contact" },
];

const Header = () => {
  const t = useText(ui.nav);
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState("");
  const { pathname } = useLocation();
  const { darkMode, toggleTheme } = useTheme();
  const { scrollYProgress } = useScroll();
  const close = () => setOpen(false);

  // Đánh dấu mục đang nằm giữa màn hình ở trang chủ
  useEffect(() => {
    if (pathname !== "/") return;
    // Hai phần có thể chồng lên nhau khi chuyển cảnh: lấy phần nằm sau vì nó ở lớp trên
    const inView = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => (isIntersecting ? inView.add(target.id) : inView.delete(target.id)));
        setSection(links.map(({ to }) => to.slice(2)).findLast((id) => inView.has(id)) ?? "");
      },
      { rootMargin: "-45% 0px -54% 0px" }
    );
    links.forEach(({ to }) => {
      const element = to.includes("#") && document.getElementById(to.split("#")[1]);
      if (element) observer.observe(element);
    });
    return () => {
      observer.disconnect();
      setSection("");
    };
  }, [pathname]);

  const renderLink = ({ to, key }, className) => {
    const current = pathname === to || to === `/#${section}`;
    return (
      <Link
        key={key}
        to={to}
        onClick={close}
        aria-current={pathname === to ? "page" : current ? "location" : undefined}
        className={`rounded-full font-medium transition-colors ${
          current ? "bg-accent text-on-accent" : "text-muted hover:bg-subtle hover:text-ink"
        } ${className}`}
      >
        {t[key]}
      </Link>
    );
  };

  return (
    <header className="fixed inset-x-3 top-3 z-40 mx-auto max-w-5xl overflow-hidden rounded-[1.75rem] border border-line bg-surface/85 shadow-lg shadow-black/5 backdrop-blur-lg">
      <div className="flex h-14 items-center justify-between gap-2 pl-5 pr-2">
        <Link to="/" onClick={close} className="flex items-center gap-2.5 text-base font-semibold">
          <span className="h-3.5 w-3.5 rounded-full bg-accent" aria-hidden="true" />
          ThuongDev
        </Link>

        <div className="flex items-center gap-1">
          <nav aria-label={t.label} className="mr-2 hidden items-center lg:flex">
            {links.map((item) => renderLink(item, "whitespace-nowrap px-3 py-2 text-sm"))}
          </nav>
          <MusicButton />
          <LanguageSwitch label={t.language} />
          <button type="button" onClick={toggleTheme} className="btn-icon hidden sm:inline-flex" aria-label={darkMode ? t.toLight : t.toDark}>
            {darkMode ? <LuSun /> : <LuMoon />}
          </button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="btn-icon lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.closeMenu : t.openMenu}
          >
            {open ? <LuX /> : <LuMenu />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label={t.label} className="border-t border-line lg:hidden">
          <div className="flex flex-col px-5 py-3">
            {links.map((item) => renderLink(item, "-mx-3 px-3 py-3 text-base"))}
            <button
              type="button"
              onClick={toggleTheme}
              className="-mx-3 flex items-center gap-3 rounded-full px-3 py-3 text-left font-medium text-muted transition-colors hover:bg-subtle hover:text-ink sm:hidden"
            >
              {darkMode ? <LuSun aria-hidden="true" /> : <LuMoon aria-hidden="true" />}
              {darkMode ? t.toLight : t.toDark}
            </button>
          </div>
        </nav>
      )}
      <Motion.div
        aria-hidden="true"
        style={{ scaleX: scrollYProgress }}
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-accent"
      />
    </header>
  );
};

export default Header;
