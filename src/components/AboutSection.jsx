import { useRef, useState } from "react";
import { motion as Motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { LuChevronLeft, LuChevronRight, LuX } from "react-icons/lu";
import Dialog from "./Dialog";
import ScrollWords from "./ScrollWords";
import { profile } from "../data/profile";
import { useText } from "../i18n/language";
import { ui } from "../i18n/ui";

const byNumber = (modules) =>
  Object.entries(modules)
    .map(([path, src]) => ({ src, num: Number(path.match(/ab(\d+)/)[1]) }))
    .sort((a, b) => a.num - b.num)
    .map(({ src }) => src);

const photos = byNumber(import.meta.glob("../assets/web/ab{?,??}.webp", { eager: true, import: "default" }));
const previews = byNumber(import.meta.glob("../assets/web/ab*-mid.webp", { eager: true, import: "default" }));

// Xen kẽ hình dạng để dải ảnh không đều tăm tắp
const shapes = [
  "aspect-[4/3] rounded-[2.5rem]",
  "aspect-[3/4] rounded-full",
  "aspect-[4/3] rounded-t-full rounded-b-[2.5rem]",
  "aspect-square rounded-full",
];

// Thứ tự: ảnh ngang nằm ở khung ngang, ảnh dọc nằm ở khung bầu dục
const rows = [
  [2, 1, 7, 15, 3, 4, 13, 11],
  [9, 8, 12, 0, 5, 6, 10, 14],
];

// Trên điện thoại các ô xếp dọc nên trượt vào xen kẽ từ hai bên
const Fact = ({ label, value, index }) => {
  const ref = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.72"] });
  const x = useTransform(scrollYProgress, [0, 1], [index % 2 ? "45%" : "-45%", "0%"]);
  const accent = index === 0;

  return (
    <Motion.div
      ref={ref}
      style={still ? undefined : { "--x": x }}
      className={`flex min-w-[min(100%,14rem)] flex-1 translate-x-[var(--x,0%)] flex-col justify-between rounded-[2rem] px-7 py-6 sm:translate-x-0 ${
        accent ? "bg-accent text-on-accent" : "bg-subtle"
      }`}
    >
      <dt className={accent ? "" : "text-muted"}>{label}</dt>
      <dd className="mt-1 text-2xl font-bold tabular-nums">{value}</dd>
    </Motion.div>
  );
};

const AboutSection = () => {
  const { about: t, common } = useText(ui);
  const { intro: introText, bio, strengths, facts } = useText(profile);
  const [index, setIndex] = useState(null);
  const step = (delta) => setIndex((i) => (i + delta + photos.length) % photos.length);
  const still = useReducedMotion();

  const introRef = useRef(null);
  const intro = useScroll({ target: introRef, offset: ["start 0.85", "end 0.5"] }).scrollYProgress;

  const galleryRef = useRef(null);
  const drift = useScroll({ target: galleryRef, offset: ["start end", "end start"] }).scrollYProgress;
  const smooth = useSpring(drift, { stiffness: 90, damping: 24 });
  const forward = useTransform(smooth, [0, 1], ["2%", "-48%"]);
  const backward = useTransform(smooth, [0, 1], ["-48%", "2%"]);

  return (
    <section id="gioi-thieu" className="sheet relative z-20 -mt-[100svh] overflow-x-clip bg-canvas pb-28 pt-24 md:pb-40 md:pt-36">
      <div className="px-5 sm:px-[4vw]">
        <h2 className="text-lg font-semibold text-muted">{t.title}</h2>
        <div ref={introRef} className="mt-6">
          {still ? (
            <p className="statement max-w-[18ch] font-bold sm:max-w-none">{introText}</p>
          ) : (
            <ScrollWords progress={intro} text={introText} className="statement font-bold" />
          )}
        </div>

        <div className="mt-14 grid gap-10 md:mt-20 lg:grid-cols-2 lg:gap-16">
          <p className="max-w-prose text-lg leading-relaxed text-muted md:text-xl md:leading-relaxed">{bio}</p>
          <div>
            <h3 className="text-xl">{t.strengths}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {strengths.map((item) => (
                <li key={item} className="rounded-full border border-line px-5 py-2.5 font-medium">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <dl className="mt-14 flex flex-wrap gap-3 md:mt-24">
          {facts.map(({ label, value }, i) => (
            <Fact key={label} label={label} value={value} index={i} />
          ))}
        </dl>
      </div>

      <div ref={galleryRef} className="mt-20 space-y-4 md:mt-32 md:space-y-6">
        <h3 className="px-5 text-2xl font-bold sm:px-[4vw] md:text-4xl">{t.gallery}</h3>
        {rows.map((row, r) => (
          <div key={r} className={still ? "overflow-x-auto" : ""}>
            <Motion.div style={still ? undefined : { x: r ? backward : forward }} className="flex w-max gap-4 px-4 md:gap-6">
              {row.map((photo, i) => (
                <button
                  key={photo}
                  type="button"
                  onClick={() => setIndex(photo)}
                  aria-label={`${t.enlarge} ${photo + 1}`}
                  className={`group h-52 shrink-0 overflow-hidden md:h-[42vh] md:max-h-[26rem] ${shapes[(i + r) % shapes.length]}`}
                >
                  <img
                    src={previews[photo]}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                  />
                </button>
              ))}
            </Motion.div>
          </div>
        ))}
      </div>

      {index !== null && (
        <Dialog
          label={t.gallery}
          className="lightbox"
          onClose={() => setIndex(null)}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") step(1);
            if (e.key === "ArrowLeft") step(-1);
          }}
        >
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between p-3 pl-5">
              <span className="text-sm tabular-nums" aria-live="polite">
                {index + 1} / {photos.length}
              </span>
              <button type="button" onClick={() => setIndex(null)} className="btn-icon" aria-label={common.close}>
                <LuX />
              </button>
            </div>
            <img src={photos[index]} alt={`${t.photo} ${index + 1}`} className="min-h-0 flex-1 object-contain px-4" />
            <div className="flex justify-center gap-4 p-3">
              <button type="button" onClick={() => step(-1)} className="btn-icon" aria-label={common.previous}>
                <LuChevronLeft />
              </button>
              <button type="button" onClick={() => step(1)} className="btn-icon" aria-label={common.next}>
                <LuChevronRight />
              </button>
            </div>
          </div>
        </Dialog>
      )}
    </section>
  );
};

export default AboutSection;
