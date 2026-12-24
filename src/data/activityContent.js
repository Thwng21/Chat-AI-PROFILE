// Nội dung chữ, dùng chung cho giao diện và trợ lý AI (api/chat.js). Ảnh nằm ở activities.js.
export const activityContent = [
  {
    id: "coding",
    title: { vi: "Lập trình", en: "Coding" },
    description: {
      vi: "Phát triển ứng dụng web với React, Tailwind CSS và các công nghệ hiện đại. Có kinh nghiệm xây dựng ứng dụng full-stack.",
      en: "Building web apps with React, Tailwind CSS and other modern tools, with hands-on full-stack experience.",
    },
    time: { vi: "2022 – hiện tại", en: "2022 – present" },
    location: { vi: "Từ xa và Đà Nẵng", en: "Remote and Da Nang" },
    details: {
      vi: ["Thành thạo React, Next.js", "Kinh nghiệm với Node.js và Express", "Xây dựng hơn 5 dự án"],
      en: ["Proficient in React and Next.js", "Experienced with Node.js and Express", "Built more than 5 projects"],
    },
  },
  {
    id: "design",
    title: { vi: "Thiết kế UI/UX", en: "UI/UX design" },
    description: {
      vi: "Tạo giao diện rõ ràng, dễ dùng và quan tâm đến tâm lý học trong thiết kế.",
      en: "Making clear, easy-to-use interfaces with an interest in the psychology behind design.",
    },
    time: { vi: "2021 – hiện tại", en: "2021 – present" },
    location: "Figma Community",
    details: {
      vi: ["Thiết kế hơn 10 giao diện web", "Sử dụng Figma, Blender", "Nghiên cứu tâm lý học UX", "Xây dựng hệ thống design token"],
      en: ["Designed more than 10 web interfaces", "Works with Figma and Blender", "Studies UX psychology", "Builds design token systems"],
    },
  },
  {
    id: "study",
    title: { vi: "Học tập", en: "Learning" },
    description: {
      vi: "Đã tốt nghiệp cử nhân Kỹ thuật Phần mềm tại Đại học Duy Tân. Tiếp tục tự học về công nghệ web hiện đại và ứng dụng di động.",
      en: "Graduated in Software Engineering from Duy Tan University. Still teaching myself modern web and mobile development.",
    },
    time: "2022 – 6/2026",
    location: { vi: "Đại học Duy Tân, Đà Nẵng", en: "Duy Tan University, Da Nang" },
    details: {
      vi: ["Ngành Kỹ thuật Phần mềm, chuyên ngành Công nghệ Phần mềm", "Tốt nghiệp loại Giỏi, GPA 3.41 / 4.0", "Tham gia CLB nghiên cứu khoa học"],
      en: ["Bachelor of Software Engineering", "Magna Cum Laude, GPA 3.41 / 4.0", "Member of the scientific research club"],
    },
  },
  {
    id: "sport",
    title: { vi: "Thể thao", en: "Sports" },
    description: {
      vi: "Đá bóng, chơi bóng chuyền để rèn luyện sức khỏe và tinh thần đồng đội.",
      en: "Football and volleyball, for fitness and team spirit.",
    },
    time: { vi: "Thứ 3, 5, 7 hằng tuần", en: "Every Tuesday, Thursday and Saturday" },
    location: { vi: "Sân vận động ĐH Duy Tân", en: "Duy Tan University stadium,...." },
    details: { vi: ["Chạy bộ 5 km mỗi sáng", "Đá bóng", "Bóng chuyền"], en: ["Runs 5 km every morning", "Football", "Volleyball"] },
  },
  {
    id: "music",
    title: { vi: "Âm nhạc", en: "Music" },
    description: {
      vi: "Chơi guitar và hát để thư giãn sau giờ làm việc căng thẳng.",
      en: "Playing guitar and singing to unwind after a long day.",
    },
    time: { vi: "Cuối tuần", en: "Weekends" },
    location: { vi: "CLB Âm nhạc ĐH Duy Tân", en: "Duy Tan University music club" },
    details: {
      vi: ["Chơi guitar được 4 năm", "Tham gia các chương trình hát"],
      en: ["4 years of guitar", "sing a song"],
    },
  },
];
