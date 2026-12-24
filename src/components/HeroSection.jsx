import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion as Motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { LuArrowDown, LuDownload } from "react-icons/lu";
import avatar from "../assets/web/avt.webp";
import teacheros from "../assets/web/teacheros-1.webp";
import piccap from "../assets/web/piccap-4.webp";
import { profile } from "../data/profile";
import { useText } from "../i18n/language";
import { ui } from "../i18n/ui";
import ScrollWords from "./ScrollWords";

// Nhãn công nghệ gắn quanh chân dung
const tags = [
  { name: "React Native", className: "-right-2 top-[8%] rotate-6 [animation-delay:500ms]" },
  { name: "Next.js", className: "-left-3 top-[80%] -rotate-6 [animation-delay:600ms]" },
  { name: "NestJS", className: "right-[4%] top-[92%] rotate-3 [animation-delay:700ms]" },
];

const HeroSection = () => {
  const t = useText(ui.hero);
  const ref = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end 2"] });
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.0005 });

  // Vòng tròn vàng nở ra phủ kín màn hình, hai dòng tên tách về hai phía
  const circleScale = useTransform(progress, [0, 0.5], [1, 11]);
  const firstLineX = useTransform(progress, [0, 0.4], ["0vw", "-110vw"]);
  const secondLineX = useTransform(progress, [0, 0.4], ["0vw", "110vw"]);
  const avatarY = useTransform(progress, [0, 0.4], ["0%", "35%"]);
  const avatarScale = useTransform(progress, [0, 0.4], [1, 1.25]);
  const avatarOpacity = useTransform(progress, [0.25, 0.42], [1, 0]);
  const introOpacity = useTransform(progress, [0, 0.16], [1, 0]);
  const introVisibility = useTransform(progress, (v) => (v > 0.17 ? "hidden" : "visible"));
  const words = useTransform(progress, [0.45, 0.82], [0, 1]);

  const move = (style) => (still ? undefined : style);

  return (
    <>
      <section ref={ref} className={still ? "" : "h-[360vh]"}>
        <div className="sticky top-0 h-svh min-h-[36rem] overflow-hidden">
          <div className="hero-disc absolute">
            <Motion.div style={move({ scale: circleScale })} className="absolute inset-0 rounded-full bg-accent" />
          </div>

          <h1 className="hero-name pointer-events-none absolute inset-x-5 font-extrabold sm:inset-x-[4vw]">
            <Motion.span style={move({ x: firstLineX })} className="block">
              <span className="rise block">Phạm Hữu</span>
            </Motion.span>
            <Motion.span style={move({ x: secondLineX })} className="block">
              <span className="rise block [animation-delay:90ms]">Thân Thương</span>
            </Motion.span>
          </h1>

          {/* Đầu nhô ra khỏi vòng tròn, phần thân được bo theo vòng tròn */}
          <Motion.div
            style={move({ y: avatarY, scale: avatarScale, opacity: avatarOpacity })}
            className="hero-disc pointer-events-none absolute"
          >
            <div className="absolute inset-x-0 bottom-0 h-[118%] overflow-hidden rounded-b-full">
              <img
                src={avatar}
                alt={`${t.portrait} ${profile.name}`}
                fetchPriority="high"
                className="rise h-full w-full object-cover object-top [animation-delay:180ms]"
              />
            </div>
            {tags.map(({ name, className }) => (
              <span
                key={name}
                aria-hidden="true"
                className={`rise absolute hidden rounded-full bg-ink px-4 py-2 font-semibold text-canvas shadow-lg md:block ${className}`}
              >
                {name}
              </span>
            ))}
          </Motion.div>

          <Motion.div
            style={move({ opacity: introOpacity, visibility: introVisibility })}
            className="absolute inset-x-5 bottom-8 flex flex-col gap-6 sm:inset-x-[4vw] md:bottom-10 md:flex-row md:items-end md:justify-between"
          >
            <p className="max-w-md leading-relaxed text-muted md:text-lg md:leading-relaxed">
              <span className="font-semibold text-ink">{t.role}</span> {t.intro}
            </p>
            <Link to="/#du-an" className="group hidden items-center gap-4 xl:flex">
              <span className="flex shrink-0 -space-x-5" aria-hidden="true">
                {[teacheros, piccap].map((src) => (
                  <img
                    key={src}
                    src={src}
                    alt=""
                    className="h-16 w-16 rounded-full border-4 border-canvas object-cover ring-1 ring-line first:object-right transition-transform duration-300 first:group-hover:-translate-x-1.5 last:group-hover:translate-x-1.5"
                  />
                ))}
              </span>
              <span className="leading-relaxed">
                <span className="block text-sm text-muted">{t.building}</span>
                <span className="font-semibold">TeacherOS, PicCap</span>
              </span>
            </Link>
            <div className="flex flex-wrap items-center gap-3">
              <a href={profile.cv} download={profile.cvFileName} className="btn btn-primary">
                <LuDownload aria-hidden="true" /> {t.cv}
              </a>
              <Link to="/about" className="btn btn-secondary">
                {t.contact}
              </Link>
              <Link to="/#du-an" className="btn-icon hidden bg-subtle sm:inline-flex" aria-label={t.toProjects}>
                <LuArrowDown />
              </Link>
            </div>
          </Motion.div>

          {!still && (
            <div className="pointer-events-none absolute inset-0 flex items-center px-5 text-on-accent sm:px-[8vw]">
              <ScrollWords progress={words} from={0} text={t.statement} className="statement font-bold" />
            </div>
          )}
        </div>
      </section>
      {still && <p className="statement bg-accent px-5 py-24 font-bold text-on-accent sm:px-[8vw]">{t.statement}</p>}
    </>
  );
};

export default HeroSection;
