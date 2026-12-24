import { useRef, useState } from "react";
import { motion as Motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { LuMusic, LuX } from "react-icons/lu";
import Dialog from "./Dialog";
import ImageCarousel from "./ImageCarousel";
import { activities as source } from "../data/activities";
import { useText } from "../i18n/language";
import { ui } from "../i18n/ui";

// Tên hoạt động trượt vào từ hai phía khi cuộn; rê chuột thì ảnh nở ra cạnh chữ
const ActivityRow = ({ activity, index, onOpen }) => {
  const ref = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center 0.6"] });
  const x = useTransform(scrollYProgress, [0, 1], [index % 2 ? "18vw" : "-18vw", "0vw"]);

  // Màn hình cảm ứng không có rê chuột: dòng nằm giữa màn hình sáng rõ, các dòng khác mờ đi
  const pass = useScroll({ target: ref, offset: ["center 0.85", "center 0.2"] }).scrollYProgress;
  const focus = useTransform(pass, [0, 0.3, 0.7, 1], [0.3, 1, 1, 0.3]);

  return (
    <li ref={ref} className="group relative">
      <Motion.div
        style={still ? undefined : { x, "--focus": focus }}
        className="opacity-[var(--focus,1)] md:opacity-100 flex items-center justify-center gap-x-3 py-1.5 md:gap-x-7"
      >
        <h3 className="display whitespace-nowrap text-[9.5vw] transition-opacity md:text-[clamp(4rem,7.5vw,8rem)] duration-300 group-hover:!opacity-100 md:[ul:hover_&]:opacity-25">
          <button type="button" onClick={onOpen} className="after:absolute after:inset-0">
            {activity.title}
          </button>
        </h3>
        <div className="flex h-10 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-accent text-2xl text-on-accent transition-[width] duration-500 ease-out md:h-24 md:w-24 md:text-4xl md:group-focus-within:w-60 md:group-hover:w-60">
          {activity.images[0] ? (
            <img src={activity.images[0]} alt="" loading="lazy" className="h-full w-full object-cover" />
          ) : (
            <LuMusic aria-hidden="true" />
          )}
        </div>
      </Motion.div>
      <p className="mb-3 text-center text-sm leading-relaxed text-muted md:mb-5 md:text-base">
        {activity.time}, {activity.location}
      </p>
    </li>
  );
};

const ActivitySection = () => {
  const { activities: t, common } = useText(ui);
  const activities = useText(source);
  const [selectedId, setSelectedId] = useState(null);
  const selected = activities.find(({ id }) => id === selectedId);
  const close = () => setSelectedId(null);

  return (
    <section id="hoat-dong" className="sheet relative z-20 -mt-12 overflow-x-clip bg-canvas pb-32 pt-24 md:pb-48">
      <h2 className="px-5 text-center text-lg font-semibold text-muted">{t.title}</h2>
      <ul className="mt-8 px-5 md:mt-12">
        {activities.map((activity, i) => (
          <ActivityRow key={activity.id} activity={activity} index={i} onOpen={() => setSelectedId(activity.id)} />
        ))}
      </ul>

      {selected && (
        <Dialog label={selected.title} onClose={close}>
          <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-line bg-surface py-2 pl-5 pr-3 sm:pl-8">
            <h3 className="text-lg">{selected.title}</h3>
            <button type="button" onClick={close} className="btn-icon" aria-label={common.close}>
              <LuX />
            </button>
          </div>
          <ImageCarousel images={selected.images} alt={selected.title} />
          <div className="space-y-6 p-5 sm:p-8">
            <div>
              <p className="text-sm text-muted">
                {selected.time}, {selected.location}
              </p>
              <p className="mt-2 max-w-prose leading-relaxed">{selected.description}</p>
            </div>
            <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed marker:text-muted">
              {selected.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          </div>
        </Dialog>
      )}
    </section>
  );
};

export default ActivitySection;
