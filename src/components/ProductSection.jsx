import { useEffect, useRef, useState } from "react";
import { motion as Motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { LuArrowUpRight, LuCheck, LuPlus } from "react-icons/lu";
import { SiGithub } from "react-icons/si";
import ProjectDialog from "./ProjectDialog";
import { projects as source } from "../data/projects";
import { useText } from "../i18n/language";
import { ui } from "../i18n/ui";

const SHOWCASE = 7;

// Màu lấy từ chính thương hiệu của từng dự án
const cardColors = {
  teacheros: "bg-[#1b2f7d]",
  gwouthfit: "bg-[#475057]",
  ttlive: "bg-[#5a5800]",
  piccap: "bg-[#a81f45]",
  xuanno: "bg-[#3d0510]",
  gopark: "bg-[#05603f]",
  vanxequan: "bg-[#b63a0a]",
};

const DesktopShots = ({ project, alt, rotate, y, back }) => (
  <>
    <Motion.img
      src={project.images[1]}
      alt=""
      loading="lazy"
      style={{ rotate: 6, y: back }}
      className="absolute -top-[4%] left-[38%] hidden w-[95%] max-w-none rounded-3xl opacity-60 shadow-xl md:block"
    />
    <Motion.img
      src={project.images[0]}
      alt={alt}
      loading="lazy"
      style={{ rotate, y }}
      className="absolute left-6 top-4 w-[115%] max-w-none origin-bottom-left rounded-2xl shadow-2xl md:left-2 md:top-[24%] md:w-[122%] md:rounded-3xl"
    />
  </>
);

const PhoneShots = ({ project, alt, rotate, y, back }) => {
  const phone = "absolute w-[46%] max-w-[17.5rem] rounded-[1.75rem] border-4 border-[#15191f] shadow-2xl md:rounded-[2.25rem] md:border-[6px]";
  return (
    <>
      <Motion.img src={project.images[1]} alt="" loading="lazy" style={{ rotate: 9, y: back }} className={`${phone} left-[50%] top-[16%]`} />
      <Motion.img src={project.images[0]} alt={alt} loading="lazy" style={{ rotate, y }} className={`${phone} left-[8%] top-[6%] md:left-[10%]`} />
    </>
  );
};

const StackCard = ({ project, last, onOpen, t }) => {
  const ref = useRef(null);
  const still = useReducedMotion();
  const enter = useScroll({ target: ref, offset: ["start end", "start start"] }).scrollYProgress;
  // Mốc nằm sau thẻ: thẻ kế tiếp lên tới đâu thì thẻ này lùi và tối dần tới đó
  const nextRef = useRef(null);
  const leave = useScroll({ target: nextRef, offset: ["start end", "start start"] }).scrollYProgress;
  const scale = useTransform(leave, [0, 1], [1, 0.88]);
  const shade = useTransform(leave, [0.2, 1], [0, 0.55]);
  const rotate = useTransform(enter, [0, 1], [14, -5]);
  const y = useTransform(enter, [0, 1], ["35%", "0%"]);
  const back = useTransform(enter, [0, 1], ["70%", "0%"]);

  // Trên điện thoại thẻ cao hơn màn hình: cuộn hết nội dung rồi mới ghim đáy thẻ lại
  useEffect(() => {
    const element = ref.current;
    const observer = new ResizeObserver(() => element.style.setProperty("--card", `${element.offsetHeight}px`));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const Shots = project.phones ? PhoneShots : DesktopShots;

  return (
    <>
    <div
      ref={ref}
      className={`stack:sticky stack:top-0 stack:flex stack:h-svh stack:items-center stack:pb-4 stack:pt-24 ${
        still ? "" : "sticky top-[min(5.5rem,calc(100svh-var(--card)-0.75rem))]"
      } ${last ? "" : "mb-[14vh] stack:mb-[45vh]"}`}
    >
      <Motion.article
        style={still || last ? undefined : { scale }}
        className={`relative grid h-full w-full origin-top overflow-hidden rounded-[2rem] text-white md:grid-cols-[1fr_1.1fr] md:rounded-[3rem] ${cardColors[project.id]}`}
      >
        <div className="flex flex-col justify-between gap-8 p-6 sm:p-10 lg:p-12">
          <p className="flex flex-wrap gap-x-5 gap-y-1 text-sm tabular-nums text-white/85">
            <span>{project.period}</span>
            <span>{project.team}</span>
          </p>
          <div>
            <h3 className="text-4xl font-bold leading-[1.1] lg:text-5xl lg:leading-[1.1] xl:text-6xl xl:leading-[1.1]">
              {project.title}
            </h3>
            <p className="mt-4 max-w-md leading-relaxed text-white/90 lg:text-lg lg:leading-relaxed">{project.summary}</p>
            <ul className="mt-5 space-y-2 stack:hidden tall:block">
              {project.highlights.map((text) => (
                <li key={text} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/20 text-sm">
                    <LuCheck aria-hidden="true" />
                  </span>
                  {text}
                </li>
              ))}
            </ul>
            <ul className="mt-5 flex max-w-md flex-wrap gap-1.5 text-sm">
              {project.tech.map((name) => (
                <li key={name} className="rounded-full border border-white/35 px-3 py-1">
                  {name}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              {/* Chưa có trang chạy thật thì nút chính dẫn tới mã nguồn */}
              <a
                href={project.link ?? project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn bg-white text-[#15191f] hover:bg-accent px-4 sm:px-6"
              >
                {project.link ? t.common.visit : t.common.source} <LuArrowUpRight aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={onOpen}
                aria-label={`${t.common.details}: ${project.title}`}
                className="btn border border-white/40 hover:bg-white/15 px-4 sm:px-6"
              >
                {t.common.details}
              </button>
              {project.link && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${t.common.source}: ${project.title}`}
                  className="btn w-11 border border-white/40 px-0 text-lg hover:bg-white/15"
                >
                  <SiGithub aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
        <div className={`relative ${project.phones ? "min-h-80 sm:min-h-[26rem]" : "min-h-60 sm:min-h-80"}`}>
          <Shots
            project={project}
            alt={`${t.projects.screenshot} ${project.title}`}
            rotate={still ? -5 : rotate}
            y={still ? 0 : y}
            back={still ? 0 : back}
          />
        </div>
        {!still && !last && (
          <Motion.div aria-hidden="true" style={{ opacity: shade }} className="pointer-events-none absolute inset-0 bg-black" />
        )}
      </Motion.article>
    </div>
    <div ref={nextRef} aria-hidden="true" />
    </>
  );
};

const ProductSection = () => {
  const t = useText(ui);
  const projects = useText(source);
  const [selectedId, setSelectedId] = useState(null);
  const selected = projects.find(({ id }) => id === selectedId);

  return (
    <section id="du-an" className="sheet relative z-10 -mt-[100svh] bg-canvas motion-reduce:-mt-12 pb-24 pt-20 md:pb-36 md:pt-28">
      <div className="px-3 sm:px-[4vw]">
        <h2 className="display px-2 sm:px-0">{t.projects.title}</h2>
        <div className="mt-10 stack:mt-0">
          {projects.slice(0, SHOWCASE).map((project, i) => (
            <StackCard
              key={project.id}
              project={project}
              last={i === SHOWCASE - 1}
              onOpen={() => setSelectedId(project.id)}
              t={t}
            />
          ))}
        </div>

        <h3 className="mt-20 px-2 text-2xl font-bold sm:px-0 md:mt-28 md:text-4xl">{t.projects.more}</h3>
        <ul className="mt-8 px-2 sm:px-0">
          {projects.slice(SHOWCASE).map((project) => (
            <li key={project.id} className="group relative border-t border-line last:border-b">
              <span
                aria-hidden="true"
                className="absolute inset-0 origin-bottom scale-y-0 bg-accent transition-transform duration-300 ease-out group-focus-within:scale-y-100 group-hover:scale-y-100"
              />
              <div className="relative flex items-center gap-6 py-7 transition-[padding] duration-300 group-focus-within:px-6 group-focus-within:text-on-accent group-hover:px-6 group-hover:text-on-accent md:py-9">
                <div className="flex-1">
                  <h4 className="text-2xl font-bold tracking-tight md:text-4xl">
                    <button type="button" onClick={() => setSelectedId(project.id)} className="text-left after:absolute after:inset-0">
                      {project.title}
                    </button>
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed">{project.tech.join(", ")}</p>
                </div>
                <p className="hidden max-w-sm flex-1 leading-relaxed lg:block">{project.summary}</p>
                <p className="hidden min-w-32 text-right tabular-nums sm:block">{project.period}</p>
                <LuPlus className="shrink-0 text-2xl transition-transform duration-300 group-hover:rotate-90" aria-hidden="true" />
              </div>
            </li>
          ))}
        </ul>
      </div>

      {selected && <ProjectDialog project={selected} onClose={() => setSelectedId(null)} />}
    </section>
  );
};

export default ProductSection;
