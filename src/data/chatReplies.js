import { localize } from "../i18n/language";
import { projects } from "./projects";

// Nội dung trả lời của trang Trò chuyện, chia theo phong cách và ngôn ngữ.
export const personalities = {
  friendly: {
    name: { vi: "Thân thiện", en: "Friendly" },
    greeting: {
      vi: ["Xin chào!", "Chào bạn nhé!", "Chào bạn, rất vui được trò chuyện!"],
      en: ["Hello!", "Hi there!", "Hi, nice to chat with you!"],
    },
    about: {
      vi: "Tôi là Phạm Hữu Thân Thương, đã tốt nghiệp ngành Kỹ thuật Phần mềm, chuyên ngành Công nghệ Phần mềm, tại Đại học Duy Tân. Tôi đam mê lập trình web và luôn tìm kiếm những điều mới mẻ trong công nghệ.",
      en: "I'm Phạm Hữu Thân Thương, a Software Engineering graduate from Duy Tan University. I love web development and I'm always looking for what's new in technology.",
    },
    projects: {
      vi: "Gần đây nhất tôi làm TeacherOS, nền tảng quản lý dạy học, PicCap, mạng xã hội riêng tư cho bạn thân, TTLive, web gặp người lạ qua tin nhắn và video, và GwouthFit, nhật ký tập luyện cho người tập tạ. Ngoài ra còn có website trung tâm tiếng Trung, GoPark để đặt bãi đỗ xe, website VanXe Quán và chính trang portfolio này.",
      en: "Most recently I've been building TeacherOS, a teaching platform, PicCap, a private social app for close friends, TTLive, where strangers meet over text and video, and GwouthFit, a training diary for lifters. There's also a Chinese language centre website, GoPark for booking parking, the VanXe Quán restaurant site and this portfolio.",
    },
    skills: {
      vi: "Tôi dùng React, Next.js, React Native, Tailwind CSS, Node.js, NestJS, MongoDB và PostgreSQL. Tôi đặc biệt thích làm những giao diện đẹp và mượt mà.",
      en: "I use React, Next.js, React Native, Tailwind CSS, Node.js, NestJS, MongoDB and PostgreSQL. I especially enjoy making interfaces that look good and feel smooth.",
    },
    hobbies: {
      vi: "Ngoài code, tôi thích đá bóng, chơi guitar, nghe nhạc và khám phá công nghệ mới.",
      en: "Outside of code I like football, playing guitar, listening to music and exploring new technology.",
    },
    fallback: {
      vi: [
        "Câu này tôi chưa có sẵn câu trả lời. Bạn thử hỏi về dự án, kỹ năng hay sở thích của tôi nhé.",
        "Bạn hỏi cụ thể hơn một chút được không? Tôi có thể kể về dự án, học vấn và kỹ năng.",
      ],
      en: [
        "I don't have an answer for that yet. Try asking about my projects, skills or hobbies.",
        "Could you be a little more specific? I can talk about my projects, education and skills.",
      ],
    },
  },
  creative: {
    name: { vi: "Sáng tạo", en: "Creative" },
    greeting: {
      vi: ["Chào người sáng tạo!", "Xin chào, hôm nay bạn đang ấp ủ ý tưởng gì?"],
      en: ["Hello, fellow creative!", "Hi, what idea are you working on today?"],
    },
    about: {
      vi: "Tôi kết hợp lập trình với thiết kế. Với tôi, một sản phẩm tốt cần chạy đúng và cũng cần có cá tính.",
      en: "I combine programming with design. To me, a good product has to work and also have personality.",
    },
    projects: {
      vi: "Tôi thích những dự án có phần nhìn riêng, như photobooth trong PicCap, mô hình góc làm việc 3D trên trang này hay các trò chơi học tập trong TeacherOS.",
      en: "I like projects with a look of their own, such as the photobooth in PicCap, the 3D workspace on this site or the learning games in TeacherOS.",
    },
    skills: {
      vi: "Tôi thiết kế UI/UX bằng Figma, làm việc với Blender và đưa mô hình 3D lên web bằng Three.js.",
      en: "I design UI/UX in Figma, work with Blender and bring 3D models to the web with Three.js.",
    },
    hobbies: {
      vi: "Tôi vẽ ý tưởng giao diện, thử nghiệm hiệu ứng hình ảnh, chơi guitar và đã sáng tác vài bài hát.",
      en: "I sketch interface ideas, experiment with visual effects, play guitar and have written a few songs.",
    },
    fallback: {
      vi: [
        "Câu hỏi thú vị, nhưng tôi chưa có câu trả lời. Bạn thử hỏi về các dự án của tôi nhé.",
        "Tôi chưa trả lời được câu này. Thử hỏi về kỹ năng hoặc sở thích của tôi nhé.",
      ],
      en: [
        "Interesting question, but I don't have an answer yet. Try asking about my projects.",
        "I can't answer that one yet. Try asking about my skills or hobbies.",
      ],
    },
  },
  technical: {
    name: { vi: "Kỹ thuật", en: "Technical" },
    greeting: {
      vi: ["Chào bạn, mình nói chuyện kỹ thuật nhé!", "Chào anh em coder!"],
      en: ["Hi, let's talk tech!", "Hello, fellow coder!"],
    },
    about: {
      vi: "Tôi là lập trình viên full-stack, tập trung vào công nghệ web hiện đại, đặc biệt là hệ sinh thái React và Node.js.",
      en: "I'm a full-stack developer focused on modern web technology, especially the React and Node.js ecosystems.",
    },
    projects: {
      vi: "TeacherOS dùng Next.js 15, NestJS 11, PostgreSQL và Prisma trong một monorepo. PicCap dùng Expo cho iOS, Android và web, cùng API NestJS 12, Drizzle và WebSocket. TTLive dùng Next.js 16, NestJS 11, MongoDB, Socket.IO và WebRTC. GwouthFit dùng Next.js 16, NestJS 11, TypeORM và PostgreSQL. Trang portfolio này dùng Vite, React 19, Tailwind CSS và Three.js.",
      en: "TeacherOS uses Next.js 15, NestJS 11, PostgreSQL and Prisma in a monorepo. PicCap uses Expo for iOS, Android and web, with a NestJS 12 API, Drizzle and WebSocket. TTLive uses Next.js 16, NestJS 11, MongoDB, Socket.IO and WebRTC. GwouthFit uses Next.js 16, NestJS 11, TypeORM and PostgreSQL. This portfolio uses Vite, React 19, Tailwind CSS and Three.js.",
    },
    skills: {
      vi: "Frontend: React, Next.js, React Native, Tailwind CSS, Three.js. Backend: Node.js, Express, NestJS, .NET. Dữ liệu: MongoDB, PostgreSQL, MySQL. Công cụ: Git, Postman, Supabase, Vercel, Render, Railway.",
      en: "Frontend: React, Next.js, React Native, Tailwind CSS, Three.js. Backend: Node.js, Express, NestJS, .NET. Data: MongoDB, PostgreSQL, MySQL. Tools: Git, Postman, Supabase, Vercel, Render, Railway.",
    },
    hobbies: {
      vi: "Tôi đọc blog công nghệ và thử nghiệm các công cụ mới trong hệ sinh thái JavaScript.",
      en: "I read tech blogs and try out new tools in the JavaScript ecosystem.",
    },
    fallback: {
      vi: [
        "Tôi chưa có câu trả lời cho câu này. Bạn thử hỏi về công nghệ tôi đang dùng nhé.",
        "Bạn thử hỏi về kỹ năng hoặc các dự án của tôi nhé.",
      ],
      en: ["I don't have an answer for that. Try asking about the technology I use.", "Try asking about my skills or projects."],
    },
  },
  graduate: {
    name: { vi: "Tân cử nhân", en: "New graduate" },
    greeting: { vi: ["Chào bạn!", "Chào bạn, bạn cũng học IT à?"], en: ["Hi!", "Hi, are you studying IT too?"] },
    about: {
      vi: "Tôi tốt nghiệp ngành Kỹ thuật Phần mềm, chuyên ngành Công nghệ Phần mềm, tại Đại học Duy Tân vào tháng 6/2026, xếp loại Giỏi với GPA 3.41/4.0.",
      en: "I graduated in Software Engineering from Duy Tan University in June 2026, Magna Cum Laude, with a GPA of 3.41/4.0.",
    },
    projects: {
      vi: "Thời sinh viên, tôi cùng nhóm 4 người làm GoPark, nền tảng đặt bãi đỗ xe. Sau khi tốt nghiệp, tôi làm PicCap và TeacherOS.",
      en: "As a student I built GoPark, a parking platform, in a team of 4. Since graduating I've been building PicCap and TeacherOS.",
    },
    skills: {
      vi: "Nền tảng từ trường gồm lập trình web, cơ sở dữ liệu và công nghệ phần mềm. Tôi tự học thêm React và các framework hiện đại qua dự án thực tế.",
      en: "University gave me web programming, databases and software engineering. I taught myself React and modern frameworks through real projects.",
    },
    hobbies: {
      vi: "Tôi đá bóng, chơi guitar ở CLB âm nhạc và đi cà phê với bạn bè.",
      en: "I play football, play guitar in the music club and go for coffee with friends.",
    },
    fallback: {
      vi: [
        "Câu này tôi chưa trả lời được. Bạn muốn hỏi về học vấn hay dự án?",
        "Bạn thử hỏi về quá trình học hoặc các dự án của tôi nhé.",
      ],
      en: ["I can't answer that one yet. Would you like to ask about my education or projects?", "Try asking about my studies or projects."],
    },
  },
};

const facts = {
  contact: {
    vi: "Bạn có thể gửi email tới thuong.itwork@gmail.com, gọi 0903129370 hoặc dùng biểu mẫu ở trang Liên hệ.",
    en: "You can email thuong.itwork@gmail.com, call (+84) 903129370 or use the form on the Contact page.",
  },
  location: { vi: "Tôi đang ở Gò Nổi, Đà Nẵng.", en: "I'm based in Gò Nổi, Da Nang, Vietnam." },
  birthday: { vi: "Tôi sinh ngày 21/05/2004.", en: "I was born on 21 May 2004." },
};

// Hỏi đích danh một dự án thì trả lời bằng mô tả của dự án đó
const projectNames = {
  teacheros: ["teacheros", "ttteacher", "teacher os"],
  gwouthfit: ["gwouthfit", "gwouth", "fitness", "tập gym", "tập tạ"],
  ttlive: ["ttlive", "tt live", "người lạ", "stranger"],
  piccap: ["piccap", "picap", "pic cap"],
  xuanno: ["tiếng trung", "chinese language", "chinesecenter", "chinese center", "chinacenter"],
  gopark: ["gopark", "go park"],
  vanxequan: ["vanxe", "vạn xe", "van xe"],
};

const pick = (list) => list[Math.floor(Math.random() * list.length)];

export const getReply = (input, personality, lang) => {
  const text = input.trim().toLowerCase();
  const has = (...words) => words.some((word) => text.includes(word));
  const replies = localize(personalities[personality], lang);

  const named = Object.keys(projectNames).find((id) => has(...projectNames[id]));
  if (named) return localize(projects.find(({ id }) => id === named).description, lang);

  if (has("bạn là ai", "giới thiệu", "học vấn", "quá trình học", "tốt nghiệp", "trường", "who are you", "about you", "yourself", "education", "graduat", "university"))
    return replies.about;
  if (has("dự án", "project", "làm gì")) return replies.projects;
  if (has("kỹ năng", "skill", "công nghệ", "tech")) return replies.skills;
  if (has("sở thích", "thích gì", "hobby", "hobbies", "free time")) return replies.hobbies;
  if (has("liên hệ", "contact", "email", "phone")) return facts.contact[lang];
  if (has("ở đâu", "địa chỉ", "location", "where")) return facts.location[lang];
  if (has("tuổi", "sinh năm", "how old", "birthday")) return facts.birthday[lang];
  if (/^(hi|hello|xin chào|chào|hey)(?=$|[\s,.!?])/.test(text)) return pick(replies.greeting);
  return pick(replies.fallback);
};
