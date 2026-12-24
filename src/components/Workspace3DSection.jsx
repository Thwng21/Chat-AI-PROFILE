import { Component, Suspense, createElement, lazy, useCallback, useRef, useState } from "react";
import { motion as Motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { skillStages } from "../data/skills";
import { useText } from "../i18n/language";
import { ui } from "../i18n/ui";

const WorkspaceScene = lazy(() => import("./WorkspaceScene"));

// Thiếu WebGL hoặc lỗi mạng thì chỉ khung 3D báo lỗi, phần còn lại của trang vẫn chạy
class SceneBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <p className="absolute inset-0 flex items-center justify-center p-6 text-center text-sm text-muted">
        {this.props.message}
      </p>
    );
  }
}

const Workspace3DSection = () => {
  const t = useText(ui.skills);
  const stages = useText(skillStages);
  const sectionRef = useRef(null);
  const [stage, setStage] = useState(0);
  const [ready, setReady] = useState(false);
  const onReady = useCallback(() => setReady(true), []);
  // Chỉ tải Three.js và mô hình khi người dùng cuộn tới gần
  const [loadRef, nearby] = useInView({ rootMargin: "900px", triggerOnce: true });
  // Ngừng vẽ khi khung 3D ra khỏi màn hình
  const [viewRef, visible] = useInView();

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end 2"] });
  // Khung tối đi vào như một tấm thẻ rồi nở rộng ra hết màn hình
  const still = useReducedMotion();
  const enter = useScroll({ target: sectionRef, offset: ["start end", "start start"] }).scrollYProgress;
  const clipPath = useTransform(enter, (v) => `inset(0% ${(1 - v) * 9}% 0% ${(1 - v) * 9}% round ${2 + (1 - v) * 2}rem ${2 + (1 - v) * 2}rem 0 0)`);
  useMotionValueEvent(scrollYProgress, "change", (v) => setStage(Math.round(v * (skillStages.length - 1))));

  return (
    <Motion.section
      ref={sectionRef}
      id="ky-nang"
      style={still ? undefined : { clipPath }}
      className="dark sheet relative z-10 h-[580vh] bg-canvas text-ink"
    >
      <div ref={loadRef} className="h-full">
        <div ref={viewRef} className="sticky top-0 h-svh min-h-[36rem] overflow-hidden rounded-[inherit]">
          <div className="scene-mask absolute inset-x-0 top-12 h-[58%] md:inset-y-0 md:left-[35%] md:right-0 md:h-full" aria-hidden="true">
            <SceneBoundary message={t.failed}>
              <Suspense fallback={null}>
                {nearby && <WorkspaceScene active={visible} progress={scrollYProgress} onReady={onReady} />}
              </Suspense>
              {!ready && (
                <p className="absolute inset-0 flex items-center justify-center text-sm text-muted">{t.loading}</p>
              )}
            </SceneBoundary>
          </div>

          {/* Điện thoại: lớp tối sau chữ để đọc rõ khi chữ chạm vào cảnh 3D */}
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[72%] bg-gradient-to-t from-canvas from-55% to-transparent md:hidden" />

          <div className="absolute inset-x-5 bottom-10 grid items-end sm:inset-x-[4vw] md:bottom-auto md:right-auto md:top-1/2 md:w-[36%] md:-translate-y-1/2 md:items-center">
            {stages.map(({ id, title, text, items, usedIn }, i) => {
              const Heading = i === 0 ? "h2" : "h3";
              return (
                <div
                  key={id}
                  className={`col-start-1 row-start-1 transition-[opacity,transform] duration-500 ease-out ${
                    i === stage ? "" : `pointer-events-none opacity-0 ${i < stage ? "-translate-y-16" : "translate-y-16"}`
                  }`}
                >
                  <Heading className="display">{title}</Heading>
                  <p className="mt-4 max-w-sm leading-relaxed text-muted md:text-lg md:leading-relaxed">{text}</p>
                  {items.length > 0 && (
                    <ul className="mt-5 flex max-w-md flex-wrap gap-2 md:mt-7">
                      {items.map(({ name, icon }) => (
                        <li key={name} className="flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-on-accent md:text-base">
                          {createElement(icon, { "aria-hidden": true })} {name}
                        </li>
                      ))}
                    </ul>
                  )}
                  {usedIn && (
                    <p className="mt-4 text-sm leading-relaxed text-muted md:mt-6 md:text-base">
                      {t.usedIn} <span className="font-medium text-ink">{usedIn}</span>
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="absolute inset-x-5 bottom-5 h-1 overflow-hidden rounded-full bg-line sm:inset-x-[4vw]" aria-hidden="true">
            <Motion.div style={{ scaleX: scrollYProgress }} className="h-full origin-left rounded-full bg-accent" />
          </div>
        </div>
      </div>
    </Motion.section>
  );
};

export default Workspace3DSection;
