import {
  SiBlender, SiDotnet, SiExpress, SiFigma, SiGit, SiGithub, SiMongodb, SiMysql, SiNestjs, SiNextdotjs, SiNodedotjs,
  SiPostgresql, SiPostman, SiRailway, SiReact, SiRender, SiSupabase, SiTailwindcss, SiThreedotjs, SiTypescript, SiVercel,
} from "react-icons/si";

// Mỗi mục ứng với một chặng camera (mảng SHOTS) trong WorkspaceScene
export const skillStages = [
  {
    id: "intro",
    title: { vi: "Kỹ năng", en: "Skills" },
    text: { vi: "Cuộn để đi một vòng quanh góc làm việc của tôi.", en: "Scroll to take a tour of my desk." },
    items: [],
  },
  {
    id: "frontend",
    title: "Frontend",
    text: { vi: "Giao diện nhanh, mượt và nhất quán trên web lẫn mobile.", en: "Fast, smooth, consistent interfaces on web and mobile." },
    items: [
      { name: "React", icon: SiReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "React Native", icon: SiReact },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Three.js", icon: SiThreedotjs },
    ],
    usedIn: "TeacherOS, GwouthFit, TTLive, PicCap, GoPark, VanXe Quán",
  },
  {
    id: "backend",
    title: "Backend",
    text: { vi: "API rõ ràng, dữ liệu gọn, dễ bảo trì lâu dài.", en: "Clear APIs and tidy data that stay easy to maintain." },
    items: [
      { name: "Node.js", icon: SiNodedotjs },
      { name: "NestJS", icon: SiNestjs },
      { name: "Express", icon: SiExpress },
      { name: ".NET", icon: SiDotnet },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "MongoDB", icon: SiMongodb },
      { name: "MySQL", icon: SiMysql },
    ],
    usedIn: "TeacherOS, GwouthFit, TTLive, PicCap, GoPark, VanXe Quán",
  },
  {
    id: "tools",
    title: { vi: "Công cụ", en: "Tools" },
    text: { vi: "Những thứ tôi mở mỗi ngày, từ viết code đến triển khai.", en: "What I open every day, from writing code to deploying it." },
    items: [
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: SiGithub },
      { name: "Postman", icon: SiPostman },
      { name: "Supabase", icon: SiSupabase },
      { name: "Vercel", icon: SiVercel },
      { name: "Render", icon: SiRender },
      { name: "Railway", icon: SiRailway },
    ],
  },
  {
    id: "design",
    title: { vi: "Thiết kế", en: "Design" },
    text: {
      vi: "Lùi lại một bước để nhìn sản phẩm bằng mắt người dùng.",
      en: "Taking a step back to see the product through the user's eyes.",
    },
    items: [
      { name: "Figma", icon: SiFigma },
      { name: "Blender", icon: SiBlender },
    ],
  },
];
