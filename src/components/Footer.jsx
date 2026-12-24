import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion as Motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import { LuArrowUp, LuArrowUpRight } from "react-icons/lu";
import { profile } from "../data/profile";
import { useText } from "../i18n/language";
import { ui } from "../i18n/ui";
import ViewCount from "./ViewCount";

const linkClass = "inline-block py-1.5 underline-offset-4 hover:underline";
const explore = [
  { to: "/#du-an", key: "projects" },
  { to: "/#ky-nang", key: "skills" },
  { to: "/#hanh-trinh", key: "journey" },
  { to: "/chat", key: "chat" },
];

const daNangTime = () =>
  new Date().toLocaleTimeString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh", hour: "2-digit", minute: "2-digit" });

const Clock = () => {
  const [time, setTime] = useState(daNangTime);
  useEffect(() => {
    const timer = setInterval(() => setTime(daNangTime()), 10000);
    return () => clearInterval(timer);
  }, []);
  return <span className="tabular-nums">{time}</span>;
};

const Footer = () => {
  const { footer: t, nav } = useText(ui);
  const ref = useRef(null);
  const still = useReducedMotion();
  const { pathname } = useLocation();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-30%", "0%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);

  return (
    <footer ref={ref} className="sheet relative overflow-hidden bg-accent text-on-accent">
      <Motion.div style={still ? undefined : { y }} className="px-5 pb-8 pt-20 sm:px-[4vw] md:pt-28">
        {pathname !== "/about" && (
          <Motion.div style={still ? undefined : { scale }} className="mb-20 origin-left md:mb-28">
            <p className="display">{t.question}</p>
            <Link
              to="/about"
              className="group mt-8 inline-flex items-center gap-4 rounded-full bg-on-accent py-3 pl-8 pr-3 text-lg font-semibold text-white md:text-2xl"
            >
              {t.write}
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-on-accent transition-transform duration-300 group-hover:rotate-45 md:h-16 md:w-16">
                <LuArrowUpRight aria-hidden="true" />
              </span>
            </Link>
          </Motion.div>
        )}

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <h2 className="text-lg">{t.contact}</h2>
            <ul className="mt-3 font-medium">
              {profile.emails.map((email) => (
                <li key={email}>
                  <a href={`mailto:${email}`} className={linkClass}>{email}</a>
                </li>
              ))}
              <li>
                <a href={`tel:${profile.phone}`} className={linkClass}>{profile.phone}</a>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="text-lg">{t.explore}</h2>
            <ul className="mt-3 font-medium">
              {explore.map(({ to, key }) => (
                <li key={to}>
                  <Link to={to} className={linkClass}>{nav[key]}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-lg">{t.social}</h2>
            <ul className="mt-3 font-medium">
              {profile.socials.map(({ name, href }) => (
                <li key={name}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>{name}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-lg">{t.time}</h2>
            <p className="mt-3 text-5xl font-extrabold tracking-tight">
              <Clock />
            </p>
          </div>
        </div>

        <div className="mt-14">
          <h2 className="text-lg">{t.scan}</h2>
          <ul className="mt-4 flex flex-wrap gap-4 sm:gap-6">
            {profile.socials.filter(({ qr }) => qr).map(({ name, href }) => (
              <li key={name}>
                <a href={href} target="_blank" rel="noopener noreferrer" className="group block text-center text-sm font-medium">
                  <span className="block rounded-2xl bg-white p-2.5 transition-transform duration-300 group-hover:-translate-y-1">
                    <QRCodeSVG value={href} size={76} fgColor="#15191f" aria-hidden="true" />
                  </span>
                  <span className="mt-2 block">{name}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-14 flex items-center justify-between gap-4 border-t border-on-accent/25 pt-6">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
            <p>© {new Date().getFullYear()} {profile.name}</p>
            <ViewCount />
          </div>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0 })}
            className="btn shrink-0 border border-on-accent/40 hover:bg-on-accent hover:text-white"
          >
            {t.top} <LuArrowUp aria-hidden="true" />
          </button>
        </div>
      </Motion.div>
    </footer>
  );
};

export default Footer;
