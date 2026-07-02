import { motion, useAnimation, AnimatePresence } from "framer-motion";
import { useEffect, useState, useCallback, useRef } from "react";
import { useInView } from "react-intersection-observer";
import {
  FaGraduationCap, FaMapMarkerAlt, FaBirthdayCake,
  FaReact, FaNodeJs, FaDatabase, FaFigma,
  FaChevronLeft, FaChevronRight, FaExpand, FaTimes, FaPause, FaPlay
} from "react-icons/fa";
import {
  SiNextdotjs, SiTailwindcss, SiMongodb,
  SiExpress, SiPostgresql, SiNestjs
} from "react-icons/si";
import { RiUserSmileLine } from "react-icons/ri";

// --- Import ảnh cho Gallery ---
const modules = import.meta.glob("../assets/ab*.{jpg,jpeg,png,webp}", {
  eager: true,  
  import: "default",
});

const activityImages = Object.entries(modules)
  .map(([path, src]) => {
    const match = path.match(/ab(\d+)\.\w+$/i);
    const num = match ? parseInt(match[1], 10) : 0;
    return { src, num, alt: `Hoạt động ${num}` };
  })
  .sort((a, b) => a.num - b.num);

const AUTOPLAY_MS = 4000;

// --- Tech Stack Data ---
const techStacks = [
  {
    label: "Frontend",
    color: "text-sky-500 dark:text-[#00f5d4]",
    bg: "bg-sky-50 dark:bg-sky-900/20 border-sky-200 dark:border-sky-800/50",
    items: [
      { icon: <FaReact className="text-sky-500" />, name: "React.js" },
      { icon: <SiNextdotjs className="text-gray-700 dark:text-gray-200" />, name: "Next.js" },
      { icon: <SiTailwindcss className="text-cyan-500" />, name: "Tailwind CSS" },
    ],
  },
  {
    label: "Backend",
    color: "text-emerald-500 dark:text-emerald-400",
    bg: "bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800/50",
    items: [
      { icon: <FaNodeJs className="text-green-600" />, name: "Node.js" },
      { icon: <SiExpress className="text-gray-700 dark:text-gray-200" />, name: "Express" },
      { icon: <SiNestjs className="text-red-500" />, name: "NestJS" },
    ],
  },
  {
    label: "Database",
    color: "text-amber-500 dark:text-amber-400",
    bg: "bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800/50",
    items: [
      { icon: <SiMongodb className="text-green-500" />, name: "MongoDB" },
      { icon: <SiPostgresql className="text-blue-500" />, name: "PostgreSQL" },
      { icon: <FaDatabase className="text-indigo-400" />, name: "Database Design" },
    ],
  },
  {
    label: "Design",
    color: "text-purple-500 dark:text-purple-400",
    bg: "bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800/50",
    items: [
      { icon: <FaFigma className="text-pink-500" />, name: "Figma" },
      { icon: <span className="text-xs font-bold text-purple-500">UX</span>, name: "UX Research" },
      { icon: <span className="text-xs font-bold text-indigo-400">UI</span>, name: "UI Design" },
    ],
  },
];

const infoItems = [
  { label: "Họ và Tên", value: "Phạm Hữu Thân Thương", icon: <RiUserSmileLine className="text-sky-500 dark:text-[#00f5d4]" /> },
  { label: "Sinh Nhật", value: "21 / 05 / 2004", icon: <FaBirthdayCake className="text-pink-400" /> },
  { label: "Địa Chỉ", value: "Gò Nổi, Đà Nẵng", icon: <FaMapMarkerAlt className="text-red-400" /> },
];

const AboutSection = () => {
  const controls = useAnimation();
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true });

  useEffect(() => {
    if (inView) controls.start("visible");
  }, [controls, inView]);

  // --- Gallery State ---
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const timerRef = useRef(null);
  const total = activityImages.length;

  const goTo = useCallback((next) => {
    setIndex(((next % total) + total) % total);
  }, [total]);

  const goNext = useCallback(() => goTo(index + 1), [goTo, index]);
  const goPrev = useCallback(() => goTo(index - 1), [goTo, index]);

  // Auto-play
  useEffect(() => {
    if (!playing || total <= 1 || lightboxOpen) return;
    timerRef.current = setInterval(goNext, AUTOPLAY_MS);
    return () => clearInterval(timerRef.current);
  }, [playing, goNext, total, lightboxOpen]);

  // Keyboard navigation
  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e) => {
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "Escape") setLightboxOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxOpen, goNext, goPrev]);

  const fadeUp = {
    hidden: { opacity: 0, y: 28 },
    visible: (i = 0) => ({
      opacity: 1, y: 0,
      transition: { type: "spring", stiffness: 150, damping: 20, delay: i * 0.08 }
    }),
  };

  const slideVariants = {
    enter: (dir) => ({ 
      opacity: 0, 
      x: dir > 0 ? 80 : -80,
      scale: 0.95
    }),
    center: { 
      opacity: 1, 
      x: 0, 
      scale: 1,
      transition: { duration: 0.4, ease: "easeOut" }
    },
    exit: (dir) => ({ 
      opacity: 0, 
      x: dir > 0 ? -80 : 80,
      scale: 0.95,
      transition: { duration: 0.3, ease: "easeIn" }
    }),
  };

  const current = activityImages[index];

  return (
    <section
      ref={ref}
      className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white dark:from-[#161b22] dark:to-[#0d1117] overflow-hidden"
    >
      {/* Subtle background blobs */}
      <div className="absolute top-0 left-1/4 w-72 h-72 bg-sky-200/30 dark:bg-sky-900/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-cyan-200/30 dark:bg-cyan-900/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">

        {/* Section header */}
        <motion.div
          initial="hidden" animate={controls} variants={fadeUp} custom={0}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-sky-100 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800 text-sky-700 dark:text-[#00f5d4] text-xs font-semibold uppercase tracking-wider font-mono mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-pulse" />
            Giới Thiệu
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
            Về{" "}
            <span className="bg-gradient-to-r from-sky-500 to-cyan-400 dark:from-[#00f5d4] dark:to-[#2de2e6] bg-clip-text text-transparent">
              Tôi và Công Nghệ 
            </span>
          </h2>
          <p className="mt-3 text-lg text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            Lập trình viên Full-stack đam mê xây dựng sản phẩm đẹp và hiệu quả
          </p>
        </motion.div>

        {/* Main grid: Left info + Right skills */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">

          {/* ── LEFT COLUMN (2/5) ── */}
          <div className="lg:col-span-2 flex flex-col gap-6">

            {/* Personal Info Card */}
            <motion.div
              initial="hidden" animate={controls} variants={fadeUp} custom={1}
              className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-[#161b22] p-6 shadow-sm"
            >
              <h3 className="text-sm font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-5">
                Thông Tin Cá Nhân
              </h3>
              <div className="space-y-4">
                {infoItems.map((item) => (
                  <div key={item.label} className="flex items-start gap-3">
                    <div className="mt-0.5 text-lg flex-shrink-0">{item.icon}</div>
                    <div>
                      <p className="text-xs text-gray-400 dark:text-gray-500">{item.label}</p>
                      <p className="text-sm font-medium text-gray-800 dark:text-gray-100">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Education Card */}
            <motion.div
              initial="hidden" animate={controls} variants={fadeUp} custom={2}
              className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-[#161b22] p-6 shadow-sm"
            >
              <h3 className="text-sm font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-5">
                Học Vấn
              </h3>
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 p-2.5 rounded-xl bg-sky-100 dark:bg-sky-900/30 text-sky-500 dark:text-[#00f5d4]">
                  <FaGraduationCap className="text-xl" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-800 dark:text-white">Đại học Duy Tân (DTU)</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Công Nghệ Phần Mềm · 2021 – 6/2026</p>
                  <div className="mt-3">
                    <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1.5">
                      <span>GPA</span>
                      <span className="font-semibold text-sky-500 dark:text-[#00f5d4]">3.41 / 4.0</span>
                    </div>
                    <div className="w-full h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={inView ? { width: "85.25%" } : { width: 0 }}
                        transition={{ delay: 0.4, duration: 1.2, ease: "easeOut" }}
                        className="h-full rounded-full bg-gradient-to-r from-sky-500 to-cyan-400"
                      />
                    </div>
                  </div>
                  <div className="mt-3 flex items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-sky-50 dark:bg-sky-900/30 text-sky-600 dark:text-sky-300 border border-sky-200 dark:border-sky-800">
                      Năm 4
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                      Tốt nghiệp
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* ── RIGHT COLUMN (3/5) — Tech Stack ── */}
          <motion.div
            initial="hidden" animate={controls} variants={fadeUp} custom={3}
            className="lg:col-span-3 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-[#161b22] p-6 shadow-sm"
          >
            <h3 className="text-sm font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-6">
              Công Nghệ & Kỹ Năng
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {techStacks.map((group, gi) => (
                <motion.div
                  key={group.label}
                  initial="hidden" animate={controls} variants={fadeUp} custom={4 + gi}
                  className={`rounded-xl border p-4 ${group.bg}`}
                >
                  <p className={`text-xs font-bold uppercase tracking-wider mb-3 ${group.color}`}>
                    {group.label}
                  </p>
                  <div className="space-y-2">
                    {group.items.map((tech) => (
                      <div key={tech.name} className="flex items-center gap-2.5">
                        <span className="text-base w-5 flex-shrink-0 flex items-center justify-center">
                          {tech.icon}
                        </span>
                        <span className="text-sm text-gray-700 dark:text-gray-200 font-medium">
                          {tech.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Tagline */}
            <p className="mt-6 text-sm text-gray-400 dark:text-gray-500 italic border-t border-gray-100 dark:border-gray-800 pt-4">
              "Tôi tin rằng code tốt không chỉ chạy đúng mà còn phải đẹp và dễ đọc."
            </p>
          </motion.div>

        </div>

        {/* ── GALLERY SECTION ── */}
        {total > 0 && (
          <motion.div
            initial="hidden"
            animate={controls}
            variants={fadeUp}
            custom={5}
            className="mt-16"
          >
            <div className="text-center mb-8">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-sky-100 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800 text-sky-700 dark:text-[#00f5d4] text-xs font-semibold uppercase tracking-wider font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-pulse" />
                Khoảnh Khắc
              </span>
            </div>

            {/* Slider */}
            <div className="relative w-full rounded-2xl overflow-hidden bg-gray-100 dark:bg-[#161b22] shadow-lg">
              <div className="relative w-full pt-[70%]">
                <AnimatePresence initial={false} mode="wait">
                  <motion.img
                    key={current.src}
                    src={current.src}
                    alt={current.alt}
                    custom={1}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="absolute inset-0 w-full h-full object-cover bg-gray-50 dark:bg-[#0d1117] cursor-pointer"
                    onClick={() => setLightboxOpen(true)}
                    onError={(e) => {
                      console.error("Lỗi load ảnh:", current.src);
                      e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect width='400' height='300' fill='%23f0f0f0'/%3E%3Ctext x='200' y='150' font-family='Arial' font-size='20' fill='%23999' text-anchor='middle'%3EKhông tìm thấy ảnh%3C/text%3E%3C/svg%3E";
                    }}
                  />
                </AnimatePresence>
              </div>

              {/* Controls */}
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 via-black/30 to-transparent">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous"
                      className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white flex items-center justify-center transition-all hover:scale-110"
                    >
                      <FaChevronLeft size={16} />
                    </button>
                    
                    <div className="flex items-center gap-1.5">
                      {activityImages.map((_, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => goTo(i)}
                          className={`h-1.5 rounded-full transition-all duration-300 ${
                            i === index
                              ? "w-7 bg-white"
                              : "w-1.5 bg-white/40 hover:bg-white/60"
                          }`}
                        />
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next"
                      className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white flex items-center justify-center transition-all hover:scale-110"
                    >
                      <FaChevronRight size={16} />
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setPlaying(!playing)}
                      aria-label={playing ? "Pause" : "Play"}
                      className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white flex items-center justify-center transition-all hover:scale-110"
                    >
                      {playing ? <FaPause size={14} /> : <FaPlay size={14} />}
                    </button>
                    <button
                      type="button"
                      onClick={() => setLightboxOpen(true)}
                      aria-label="Expand"
                      className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white flex items-center justify-center transition-all hover:scale-110"
                    >
                      <FaExpand size={16} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Counter */}
              <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-black/50 backdrop-blur-sm text-white text-xs font-mono">
                {String(index + 1).padStart(2, "0")}/{String(total).padStart(2, "0")}
              </div>
            </div>

            {/* Thumbnails */}
            <div className="mt-4 flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
              {activityImages.map((img, i) => (
                <button
                  key={img.src}
                  type="button"
                  onClick={() => goTo(i)}
                  className={`relative flex-shrink-0 w-16 h-12 rounded-lg overflow-hidden transition-all duration-200 ${
                    i === index
                      ? "ring-2 ring-blue-500 dark:ring-[#00f5d4] ring-offset-2 ring-offset-white dark:ring-offset-[#0d1117]"
                      : "opacity-60 hover:opacity-100"
                  }`}
                >
                  <img 
                    src={img.src} 
                    alt={img.alt} 
                    className="w-full h-full object-cover"
                    loading="lazy"
                    onError={(e) => {
                      e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Crect width='100' height='100' fill='%23f0f0f0'/%3E%3Ctext x='50' y='55' font-family='Arial' font-size='12' fill='%23999' text-anchor='middle'%3E?%3C/text%3E%3C/svg%3E";
                    }}
                  />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
            onClick={() => setLightboxOpen(false)}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              className="absolute top-4 right-4 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all hover:scale-110"
            >
              <FaTimes size={24} />
            </button>

            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); goPrev(); }}
              className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all hover:scale-110"
            >
              <FaChevronLeft size={24} />
            </button>

            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); goNext(); }}
              className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all hover:scale-110"
            >
              <FaChevronRight size={24} />
            </button>

            <motion.img
              key={current.src}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.25 }}
              src={current.src}
              alt={current.alt}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] max-w-[90vw] object-contain rounded-lg"
              onError={(e) => {
                e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect width='400' height='300' fill='%23333'/%3E%3Ctext x='200' y='150' font-family='Arial' font-size='20' fill='%23999' text-anchor='middle'%3ELỗi tải ảnh%3C/text%3E%3C/svg%3E";
              }}
            />

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm text-white text-sm font-mono">
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default AboutSection;