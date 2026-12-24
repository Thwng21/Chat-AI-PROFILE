import { useRef } from "react";
import { motion as Motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { journey } from "../data/journey";
import { useText } from "../i18n/language";
import { ui } from "../i18n/ui";

const shapes = ["rounded-[2.5rem]", "rounded-t-full rounded-b-[2.5rem]", "rounded-full", "rounded-b-full rounded-t-[2.5rem]"];

// Đường uốn đi qua tâm từng mốc, phình sang trái rồi sang phải
const path = journey.reduce((d, _, i) => {
  if (i === journey.length - 1) return d;
  const bend = i % 2 ? 4 : 96;
  return `${d} C ${bend} ${i * 100 + 85}, ${bend} ${i * 100 + 115}, 50 ${i * 100 + 150}`;
}, "M 50 50");

const Line = ({ className }) => (
  <svg viewBox={`0 0 100 ${journey.length * 100}`} preserveAspectRatio="none" fill="none" className="h-full w-full">
    <path d={path} vectorEffect="non-scaling-stroke" strokeLinecap="round" className={className} />
  </svg>
);

const Stop = ({ item, index }) => {
  const ref = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const slide = useTransform(scrollYProgress, [0, 0.22], ["2.5rem", "0rem"]);
  const closed = useTransform(scrollYProgress, [0.1, 0.45], [1, 0]);
  const clipPath = useTransform(closed, (v) => `inset(${v * 28}% ${v * 34}% round ${2 + v * 3}rem)`);
  const flip = index % 2 === 1;

  return (
    <li ref={ref} className="grid grid-cols-[3rem_1fr] items-center gap-x-5 md:grid-cols-[1fr_9rem_1fr] md:gap-x-8">
      <span
        aria-hidden="true"
        className="relative col-start-1 row-start-1 h-6 w-6 justify-self-center rounded-full border-[6px] border-accent bg-subtle md:col-start-2 md:h-9 md:w-9 md:border-8"
      />
      <Motion.div
        style={still ? undefined : { "--slide": slide }}
        className={`col-start-2 row-start-1 translate-x-[var(--slide,0rem)] py-8 md:translate-x-0 ${flip ? "md:col-start-3" : "md:col-start-1 md:text-right"}`}
      >
        <p className="text-4xl font-extrabold tabular-nums leading-tight tracking-tight md:text-6xl">{item.date}</p>
        <h3 className="mt-3 text-xl md:text-2xl">{item.title}</h3>
        <p className={`mt-2 max-w-sm leading-relaxed text-muted md:text-lg md:leading-relaxed ${flip ? "" : "md:ml-auto"}`}>
          {item.text}
        </p>
        <Motion.div style={still ? undefined : { clipPath }} className="mt-5 h-44 overflow-hidden rounded-[2rem] md:hidden">
          <Motion.img
            src={item.image}
            alt=""
            loading="lazy"
            style={still ? undefined : { y, scale: 1.25 }}
            className="h-full w-full object-cover"
          />
        </Motion.div>
      </Motion.div>
      <div
        className={`row-start-1 hidden h-72 w-full max-w-md overflow-hidden md:block ${shapes[index % shapes.length]} ${
          flip ? "col-start-1 justify-self-end" : "col-start-3"
        }`}
      >
        <Motion.img
          src={item.image}
          alt=""
          loading="lazy"
          style={still ? undefined : { y, scale: 1.25 }}
          className="h-full w-full object-cover"
        />
      </div>
    </li>
  );
};

const JourneySection = () => {
  const t = useText(ui.journey);
  const items = useText(journey);
  const ref = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.6", "end 0.6"] });
  const drawn = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  const clipPath = useTransform(drawn, (v) => `inset(0 -20px ${(1 - v) * 100}% -20px)`);

  // Mép trên đi vào như mái vòm rồi phẳng dần
  const sectionRef = useRef(null);
  const enter = useScroll({ target: sectionRef, offset: ["start end", "start 0.15"] }).scrollYProgress;
  const dome = useTransform(enter, (v) => `inset(0% 0% 0% 0% round ${50 - v * 42}vw ${50 - v * 42}vw 0 0)`);

  return (
    <Motion.section
      ref={sectionRef}
      id="hanh-trinh"
      style={still ? undefined : { clipPath: dome }}
      className="sheet relative z-20 -mt-12 overflow-x-clip bg-subtle px-5 pb-36 pt-28 sm:px-[4vw] md:pb-52 md:pt-40"
    >
      <h2 className="display md:text-center">{t.title}</h2>
      <div ref={ref} className="relative mx-auto mt-10 max-w-6xl md:mt-16">
        <div aria-hidden="true" className="absolute inset-y-0 left-0 w-12 md:left-1/2 md:w-36 md:-translate-x-1/2">
          <Line className="stroke-line stroke-[3px]" />
          <Motion.div style={still ? undefined : { clipPath }} className="absolute inset-0">
            <Line className="stroke-accent stroke-[6px] md:stroke-[10px]" />
          </Motion.div>
        </div>
        <ol className="relative grid auto-rows-fr md:gap-0">
          {items.map((item, i) => (
            <Stop key={journey[i].title.vi} item={item} index={i} />
          ))}
        </ol>
      </div>
    </Motion.section>
  );
};

export default JourneySection;
