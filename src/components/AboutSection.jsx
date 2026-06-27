import { motion } from "framer-motion";
import { useEffect } from "react";
import { useInView } from "react-intersection-observer";
import { useAnimation } from "framer-motion";
import {
  FaGraduationCap, FaMapMarkerAlt, FaBirthdayCake,
  FaReact, FaNodeJs, FaDatabase, FaFigma
} from "react-icons/fa";
import {
  SiNextdotjs, SiTailwindcss, SiMongodb,
  SiExpress, SiPostgresql, SiNestjs
} from "react-icons/si";
import { RiUserSmileLine } from "react-icons/ri";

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

  const fadeUp = {
    hidden: { opacity: 0, y: 28 },
    visible: (i = 0) => ({
      opacity: 1, y: 0,
      transition: { type: "spring", stiffness: 150, damping: 20, delay: i * 0.08 }
    }),
  };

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
      </div>
    </section>
  );
};

export default AboutSection;