import { motion, useAnimation, AnimatePresence } from "framer-motion";
import { useEffect, useState, useCallback, useRef } from "react";
import { useInView } from "react-intersection-observer";
import {
  FaGraduationCap, FaMapMarkerAlt, FaBirthdayCake,
  FaReact, FaNodeJs, FaDatabase, FaFigma, FaMobile,
  FaChevronLeft, FaChevronRight, FaExpand, FaTimes, FaPause, FaPlay
} from "react-icons/fa";
import {
  SiNextdotjs, SiTailwindcss, SiMongodb,
  SiExpress, SiPostgresql, SiNestjs,
  SiPostman, SiThreedotjs, SiDotnet,
  SiGit, SiGithub
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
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
    color: "text-stone-600 dark:text-stone-300",
    bg: "bg-stone-100 dark:bg-[#1f2937] border-stone-200 dark:border-stone-700",
    items: [
      { icon: <FaReact className="text-[#61DAFB]" />, name: "React.js" },
      { icon: <FaMobile className="text-[#61DAFB]" />, name: "React Native" },
      { icon: <SiNextdotjs className="text-stone-800 dark:text-stone-100" />, name: "Next.js" },
      { icon: <SiThreedotjs className="text-black dark:text-stone-100" />, name: "Three.js" },
      { icon: <SiTailwindcss className="text-[#38BDF8]" />, name: "Tailwind CSS" },
    ],
  },
  {
    label: "Backend",
    color: "text-stone-600 dark:text-stone-300",
    bg: "bg-stone-100 dark:bg-[#1f2937] border-stone-200 dark:border-stone-700",
    items: [
      { icon: <FaNodeJs className="text-[#68A063]" />, name: "Node.js" },
      { icon: <SiExpress className="text-stone-700 dark:text-stone-200" />, name: "Express" },
      { icon: <SiNestjs className="text-[#E0234E]" />, name: "NestJS" },
      { icon: <SiDotnet className="text-[#512BD4]" />, name: ".NET" },
    ],
  },
  {
    label: "Database",
    color: "text-stone-600 dark:text-stone-300",
    bg: "bg-stone-100 dark:bg-[#1f2937] border-stone-200 dark:border-stone-700",
    items: [
      { icon: <SiMongodb className="text-[#47A248]" />, name: "MongoDB" },
      { icon: <SiPostgresql className="text-[#336791]" />, name: "PostgreSQL" },
      { icon: <FaDatabase className="text-stone-700 dark:text-stone-200" />, name: "Database Design" },
    ],
  },
  {
    label: "Design",
    color: "text-stone-600 dark:text-stone-300",
    bg: "bg-stone-100 dark:bg-[#1f2937] border-stone-200 dark:border-stone-700",
    items: [
      { icon: <FaFigma className="text-[#F24E1E]" />, name: "Figma" },
      { icon: <span className="text-xs font-bold text-stone-700 dark:text-stone-200">UX</span>, name: "UX Research" },
      { icon: <span className="text-xs font-bold text-stone-700 dark:text-stone-200">UI</span>, name: "UI Design" },
    ],
  },
  {
    label: "Tools",
    color: "text-stone-600 dark:text-stone-300",
    bg: "bg-stone-100 dark:bg-[#1f2937] border-stone-200 dark:border-stone-700",
    items: [
      { icon: <VscVscode className="text-[#007ACC]" />, name: "VS Code" },
      { icon: <SiPostman className="text-[#FF6C37]" />, name: "Postman" },
      { icon: <SiGit className="text-[#F05032]" />, name: "Git" },
      { icon: <SiGithub className="text-stone-800 dark:text-stone-100" />, name: "GitHub" },
    ],
  },
];

const infoItems = [
  { label: "Họ và Tên", value: "Phạm Hữu Thân Thương", icon: <RiUserSmileLine className="text-stone-700" /> },
  { label: "Sinh Nhật", value: "21 / 05 / 2004", icon: <FaBirthdayCake className="text-stone-600" /> },
  { label: "Địa Chỉ", value: "Gò Nổi, Đà Nẵng", icon: <FaMapMarkerAlt className="text-stone-600" /> },
];

const AboutSection = () => {
  const controls = useAnimation();
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true });
  const [activeTechByGroup, setActiveTechByGroup] = useState({});

  useEffect(() => {
    if (inView) controls.start("visible");
  }, [controls, inView]);

  useEffect(() => {
    const ticker = setInterval(() => {
      setActiveTechByGroup((prev) => {
        const next = {};
        techStacks.forEach((group, gi) => {
          const current = typeof prev[gi] === "number" ? prev[gi] : -1;
          next[gi] = (current + 1) % group.items.length;
        });
        return next;
      });
    }, 1800);

    return () => clearInterval(ticker);
  }, []);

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
      className="relative py-20 px-4 sm:px-6 lg:px-8 bg-[#f7f7f5] dark:bg-[#111827] border-y border-stone-200 dark:border-stone-700 overflow-hidden"
    >
      {/* Subtle background blobs */}
      <div className="absolute top-0 left-1/4 w-72 h-72 bg-stone-200/60 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-stone-200/70 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">

        {/* Section header */}
        <motion.div
          initial="hidden" animate={controls} variants={fadeUp} custom={0}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-stone-200 dark:bg-stone-700 border border-stone-300 dark:border-stone-600 text-stone-700 dark:text-stone-100 text-xs font-semibold uppercase tracking-wider font-mono mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-stone-700 dark:bg-stone-200 animate-pulse" />
            Giới Thiệu
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-stone-900 dark:text-stone-100">
            Về{" "}
            <span className="text-stone-600 dark:text-stone-300">
              Tôi và Công Nghệ 
            </span>
          </h2>
          <p className="mt-3 text-lg text-stone-600 dark:text-stone-300 max-w-xl mx-auto">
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
              <h3 className="text-sm font-semibold uppercase tracking-widest text-gray-500 dark:text-stone-300 mb-5">
                Thông Tin Cá Nhân
              </h3>
              <div className="space-y-4">
                {infoItems.map((item) => (
                  <div key={item.label} className="flex items-start gap-3">
                    <div className="mt-0.5 text-lg flex-shrink-0">{item.icon}</div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-stone-300">{item.label}</p>
                      <p className="text-sm font-medium text-gray-800 dark:text-stone-100">{item.value}</p>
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
              <h3 className="text-sm font-semibold uppercase tracking-widest text-gray-500 dark:text-stone-300 mb-5">
                Học Vấn
              </h3>
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 p-2.5 rounded-xl bg-stone-100 text-stone-700">
                  <FaGraduationCap className="text-xl" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-800 dark:text-white">Đại học Duy Tân (DTU)</p>
                  <p className="text-xs text-gray-500 dark:text-stone-300 mt-0.5">Công Nghệ Phần Mềm · 2021 – 6/2026</p>
                  <div className="mt-3">
                    <div className="flex justify-between text-xs text-stone-500 mb-1.5">
                      <span>GPA</span>
                      <span className="font-semibold text-stone-800">3.41 / 4.0</span>
                    </div>
                    <div className="w-full h-1.5 bg-stone-200 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={inView ? { width: "85.25%" } : { width: 0 }}
                        transition={{ delay: 0.4, duration: 1.2, ease: "easeOut" }}
                        className="h-full rounded-full bg-stone-700"
                      />
                    </div>
                  </div>
                  <div className="mt-3 flex items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-stone-100 text-stone-700 border border-stone-200">
                      Năm 4
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-stone-100 text-stone-700 border border-stone-200">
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
            className="lg:col-span-3 rounded-2xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#1f2937] p-6 shadow-sm"
          >
            <h3 className="text-sm font-semibold uppercase tracking-widest text-gray-500 dark:text-stone-300 mb-6">
              Công Nghệ & Kỹ Năng
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {techStacks.map((group, gi) => (
                <motion.div
                  key={group.label}
                  initial="hidden" animate={controls} variants={fadeUp} custom={4 + gi}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className={`rounded-xl border p-4 relative overflow-hidden ${group.bg}`}
                >
                  <motion.div
                    aria-hidden="true"
                    className="absolute left-0 top-0 h-full w-[2px] bg-stone-500/60 dark:bg-stone-300/60"
                    animate={{ y: ["-100%", "100%"] }}
                    transition={{ duration: 2.8, ease: "linear", repeat: Infinity, delay: gi * 0.25 }}
                  />
                  <p className={`text-xs font-bold uppercase tracking-wider mb-3 ${group.color}`}>
                    {group.label}
                  </p>
                  <div className="space-y-2">
                    {group.items.map((tech, ti) => (
                      <motion.div
                        key={tech.name}
                        whileHover={{ x: 5, scale: 1.01 }}
                        transition={{ duration: 0.18 }}
                        className={`flex items-center gap-2.5 rounded-md px-2 py-1 transition-colors ${activeTechByGroup[gi] === ti ? "bg-stone-200/70 dark:bg-stone-700/70" : ""}`}
                      >
                        <span className="text-base w-5 flex-shrink-0 flex items-center justify-center">
                          {tech.icon}
                        </span>
                        <span className="text-sm text-gray-700 dark:text-stone-100 font-medium">
                          {tech.name}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Tagline */}
            <p className="mt-6 text-sm text-gray-500 dark:text-stone-300 italic border-t border-gray-200 dark:border-stone-700 pt-4">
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
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-stone-200 dark:bg-stone-700 border border-stone-300 dark:border-stone-600 text-stone-700 dark:text-stone-100 text-xs font-semibold uppercase tracking-wider font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-stone-700 dark:bg-stone-200 animate-pulse" />
                Khoảnh Khắc
              </span>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
              <div className="xl:col-span-8">
                <div className="relative w-full rounded-2xl overflow-hidden bg-gray-100 dark:bg-[#161b22] shadow-lg border border-stone-200 dark:border-stone-700">
                  <div className="relative w-full pt-[66%]">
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

                  <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-black/55 backdrop-blur-sm text-white text-xs font-mono">
                    {String(index + 1).padStart(2, "0")}/{String(total).padStart(2, "0")}
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/75 via-black/30 to-transparent">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-white text-sm font-medium truncate pr-2">{current.alt}</p>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={goPrev}
                          aria-label="Previous"
                          className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white flex items-center justify-center transition-all hover:scale-110"
                        >
                          <FaChevronLeft size={16} />
                        </button>
                        <button
                          type="button"
                          onClick={goNext}
                          aria-label="Next"
                          className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white flex items-center justify-center transition-all hover:scale-110"
                        >
                          <FaChevronRight size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="xl:col-span-4">
                <div className="h-full rounded-2xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#161b22] p-4 shadow-sm flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-300">Bộ Sưu Tập</h4>
                    <span className="text-xs font-mono text-stone-500 dark:text-stone-300">{total} ảnh</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setPlaying(!playing)}
                      aria-label={playing ? "Pause" : "Play"}
                      className="h-10 rounded-lg border border-stone-200 dark:border-stone-700 bg-stone-100 dark:bg-[#0d1117] text-stone-700 dark:text-stone-100 flex items-center justify-center gap-2 hover:bg-stone-200 dark:hover:bg-[#111827] transition-colors"
                    >
                      {playing ? <FaPause size={12} /> : <FaPlay size={12} />}
                      <span className="text-xs font-medium">{playing ? "Tạm dừng" : "Tự chạy"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setLightboxOpen(true)}
                      aria-label="Expand"
                      className="h-10 rounded-lg border border-stone-200 dark:border-stone-700 bg-stone-100 dark:bg-[#0d1117] text-stone-700 dark:text-stone-100 flex items-center justify-center gap-2 hover:bg-stone-200 dark:hover:bg-[#111827] transition-colors"
                    >
                      <FaExpand size={12} />
                      <span className="text-xs font-medium">Phóng to</span>
                    </button>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {activityImages.map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => goTo(i)}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          i === index
                            ? "w-7 bg-stone-600 dark:bg-stone-300"
                            : "w-1.5 bg-stone-300 dark:bg-stone-600 hover:bg-stone-500 dark:hover:bg-stone-400"
                        }`}
                      />
                    ))}
                  </div>

                  <div className="grid grid-cols-4 sm:grid-cols-6 xl:grid-cols-3 gap-2 max-h-[260px] overflow-y-auto pr-1">
                    {activityImages.map((img, i) => (
                      <button
                        key={img.src}
                        type="button"
                        onClick={() => goTo(i)}
                        className={`relative w-full aspect-[4/3] rounded-lg overflow-hidden transition-all duration-200 ${
                          i === index
                            ? "ring-2 ring-stone-500 dark:ring-stone-300 ring-offset-2 ring-offset-white dark:ring-offset-[#161b22]"
                            : "opacity-70 hover:opacity-100"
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
                </div>
              </div>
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