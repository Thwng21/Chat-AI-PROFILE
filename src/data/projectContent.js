// Nội dung chữ, dùng chung cho giao diện và trợ lý AI (api/chat.js). Ảnh nằm ở projects.js.
const solo = { vi: "Dự án cá nhân", en: "Solo project" };

// Bảy dự án đầu hiển thị dạng thẻ lớn, các dự án còn lại nằm trong danh sách bên dưới.
// highlights: ba ý ngắn hiện ngay trên thẻ. phones: ảnh chụp dọc từ điện thoại.
export const projectContent = [
  {
    id: "teacheros",
    title: "TeacherOS (TTTeacher)",
    team: solo,
    summary: {
      vi: "Nền tảng quản lý dạy học cho giáo viên: lịch dạy, giáo án, lớp học, điểm danh, đề kiểm tra và sổ điểm trong một nơi.",
      en: "A teaching platform that keeps schedules, lesson plans, classes, attendance, tests and gradebooks in one place.",
    },
    description: {
      vi: "TeacherOS gom công việc của giáo viên vào một hệ thống: thời khóa biểu, giáo án theo Công văn 5512, tạo và trộn đề kiểm tra, điểm danh, sổ điểm theo Thông tư 22, trò chơi học tập và kho học liệu Tin học. Học sinh có cổng riêng để xem lịch, làm bài, nộp bài và xem điểm.",
      en: "TeacherOS brings a teacher's work into one system: timetables, lesson plans that follow Vietnam's Official Letter 5512, test creation and shuffling, attendance, gradebooks under Circular 22, learning games and a computer science resource library. Students get their own portal to see schedules, do and submit work, and check grades.",
    },
    period: { vi: "2026 – hiện tại", en: "2026 – present" },
    link: "https://ttteacher.vercel.app",
    github: "https://github.com/Thwng21/TeacherSystem",
    tech: ["Next.js 15", "NestJS 11", "TypeScript", "PostgreSQL", "Prisma", "Tailwind CSS 4"],
    highlights: {
      vi: ["Soạn giáo án và xuất Word", "30 mẫu đề, trộn nhiều mã đề", "Điểm danh bằng mã 6 số"],
      en: ["Lesson plans with Word export", "30 test templates with shuffled versions", "Attendance by 6-digit code"],
    },
    features: {
      vi: [
        "Soạn giáo án, lưu nhiều phiên bản và xuất Word",
        "30 mẫu đề kiểm tra, trộn nhiều mã đề, xuất PDF và Word",
        "Điểm danh thủ công hoặc bằng mã 6 số thay đổi liên tục",
        "Giao bài, chấm điểm và thống kê kết quả học tập",
        "Trò chơi ôn bài và phòng thực hành Scratch",
        "Phân quyền giáo viên, học sinh và quản trị viên",
      ],
      en: [
        "Lesson plans with version history and Word export",
        "30 test templates, shuffled versions, PDF and Word export",
        "Attendance by hand or with a rotating 6-digit code",
        "Assignments, grading and learning statistics",
        "Review games and a Scratch practice room",
        "Separate roles for teachers, students and admins",
      ],
    },
  },
  {
    id: "gwouthfit",
    title: "GwouthFit",
    team: solo,
    summary: {
      vi: "Nhật ký tập luyện cho người tập tạ: lịch tập, từng hiệp, số đo, bữa ăn và ảnh cơ thể trong một nơi.",
      en: "A training diary for lifters that keeps workouts, sets, measurements, meals and progress photos in one place.",
    },
    description: {
      vi: "GwouthFit theo người tập từ lúc lên lịch tới lúc đặt tạ xuống. Mỗi buổi tập hiện thành một thanh đòn, xong bài nào thì lắp bánh tạ bài đó. Trong buổi tập, ứng dụng nhắc mức tạ lần trước, tính bánh cần lắp mỗi bên và đếm giờ nghỉ giữa hiệp. Số đo, dinh dưỡng và ảnh được lưu theo ngày để xem lại bằng biểu đồ và thanh trượt so sánh trước, sau.",
      en: "GwouthFit follows a lifter from planning a session to putting the bar down. Each workout appears as a barbell, and finishing an exercise loads its plate. During a session the app shows last time's weight, works out the plates for each side and times the rest between sets. Measurements, nutrition and photos are saved by day, then reviewed with charts and a before and after slider.",
    },
    period: { vi: "2026", en: "2026" },
    github: "https://github.com/Thwng21/Fitness",
    tech: ["Next.js 16", "NestJS 11", "TypeScript", "PostgreSQL", "TypeORM", "Supabase", "Tailwind CSS 4"],
    highlights: {
      vi: ["Đếm từng hiệp, có đồng hồ nghỉ", "So ảnh trước và sau bằng thanh trượt", "Biểu đồ và kỷ lục cá nhân"],
      en: ["Set-by-set tracking with a rest timer", "Before and after photo slider", "Charts and personal records"],
    },
    features: {
      vi: [
        "Lịch tháng với vòng tiến độ từng ngày, lên lịch từ giáo án",
        "Giáo án gợi ý và giáo án tự tạo, kèm ghi chú và video kỹ thuật",
        "Nhắc mức tạ lần trước và tính bánh tạ cần lắp mỗi bên",
        "Số đo, BMI, calo, đạm, bột, béo và nước cho từng ngày",
        "Chụp ảnh hẹn giờ, chụp liên tiếp và so sánh hai ngày bất kỳ",
        "Dữ liệu tách riêng theo tài khoản, tải về hoặc xóa hẳn được",
      ],
      en: [
        "A month calendar with daily progress rings, planned from templates",
        "Starter and custom programmes with form notes and videos",
        "Last time's weight and the plates to load on each side",
        "Measurements, BMI, calories, macros and water for any day",
        "Timed and burst photos, with any two days compared side by side",
        "Private data per account that can be exported or fully deleted",
      ],
    },
  },
  {
    id: "ttlive",
    title: "TTLive",
    team: solo,
    summary: {
      vi: "Web gặp người lạ ngẫu nhiên để nhắn tin và gọi video, hợp thì kết bạn để giữ liên lạc.",
      en: "A web app that matches you with a random stranger to text or video chat, and lets you stay in touch as friends.",
    },
    description: {
      vi: "TTLive ghép hai người đang chờ, ưu tiên người khác giới và ở cùng khu vực, rồi mở phòng nhắn tin và gọi video. Hình và tiếng đi thẳng giữa hai trình duyệt qua WebRTC, còn máy chủ NestJS lo hàng chờ, tin nhắn và xác thực. Hai bên cùng đồng ý thì thành bạn bè, có thể nhắn tin riêng và gọi cho nhau. Người dùng cũng có thể chặn và báo cáo.",
      en: "TTLive pairs two people from a waiting queue, favouring the opposite gender and the same area, then opens a room for text and video. Video and audio go directly between the two browsers over WebRTC, while a NestJS server handles the queue, messages and authentication. When both agree they become friends who can message and call each other. People can also block and report.",
    },
    period: { vi: "2026", en: "2026" },
    github: "https://github.com/Thwng21/TTLIVE",
    tech: ["Next.js 16", "NestJS 11", "TypeScript", "MongoDB", "Socket.IO", "WebRTC", "Tailwind CSS 4"],
    highlights: {
      vi: ["Ghép đôi theo giới tính và khu vực", "Gọi video trực tiếp bằng WebRTC", "Giao diện Việt, Anh và Trung"],
      en: ["Matching by gender and area", "Direct video calls over WebRTC", "Vietnamese, English and Chinese"],
    },
    features: {
      vi: [
        "Ghép đôi ngẫu nhiên, chuyển người bất cứ lúc nào",
        "Gửi chữ, ảnh, video và tin nhắn thoại",
        "Bật, tắt camera và mic ngay trong cuộc trò chuyện",
        "Kết bạn, nhắn tin riêng có lưu lịch sử, gọi thoại và gọi video",
        "Bảng tin có ảnh, lượt thích, bình luận và chia sẻ",
        "Chặn và báo cáo, người đã chặn không được ghép lại",
      ],
      en: [
        "Random matching, with the option to move on at any time",
        "Text, photos, videos and voice messages",
        "Camera and mic can be switched on or off mid-conversation",
        "Friends, private messages with history, voice and video calls",
        "A feed with photos, likes, comments and shares",
        "Block and report, with blocked people never matched again",
      ],
    },
  },
  {
    id: "piccap",
    title: "PicCap",
    phones: true,
    team: solo,
    summary: {
      vi: "Mạng xã hội riêng tư để gửi ảnh, video, ghi âm và bài hát cho bạn thân, chạy trên điện thoại và trình duyệt.",
      en: "A private social app for sending photos, videos, voice notes and songs to close friends, on phones and the web.",
    },
    description: {
      vi: "PicCap giúp nhóm bạn thân chia sẻ khoảnh khắc: chụp, quay, ghi âm hoặc chọn bài hát rồi gửi cho người được chọn hay cả nhóm. Ứng dụng có nhắn tin, gọi video, photobooth và dòng thời gian kỷ niệm theo ngày. Một mã nguồn Expo dùng chung cho iOS, Android và web, đi cùng API NestJS riêng.",
      en: "PicCap lets close friends share moments: take a photo, record a video or voice note, or pick a song, then send it to chosen people or a whole group. It includes messaging, video calls, a photobooth and a day-by-day memory timeline. One Expo codebase serves iOS, Android and the web, backed by its own NestJS API.",
    },
    period: { vi: "11/2026 – hiện tại", en: "11/2026 – present" },
    link: "https://piccap.vercel.app",
    github: "https://github.com/Thwng21/PicCap",
    tech: ["React Native", "Expo", "TypeScript", "NestJS 12", "PostgreSQL", "Drizzle", "WebSocket", "WebRTC"],
    highlights: {
      vi: ["Ảnh, video, ghi âm và nhạc", "Nhắn tin và gọi video nhóm", "Photobooth với 19 bố cục"],
      en: ["Photos, videos, voice and music", "Messaging and group video calls", "Photobooth with 19 layouts"],
    },
    features: {
      vi: [
        "Gửi ảnh, video, ghi âm và lời bài hát chạy theo nhạc",
        "Nhắn tin riêng và nhóm, có tin nhắn thoại và thả cảm xúc",
        "Gọi video một-một và gọi nhóm",
        "Photobooth 19 bố cục, hơn 50 khung viền và gần 100 sticker",
        "Dòng thời gian kỷ niệm theo ngày và tháng",
        "Kết bạn bằng liên kết mời hoặc mã QR",
        "Xác thực 2 lớp, đăng nhập bằng Google hoặc Facebook",
      ],
      en: [
        "Send photos, videos, voice notes and lyrics that follow the music",
        "Private and group chat with voice messages and reactions",
        "One-to-one and group video calls",
        "Photobooth with 19 layouts, 50+ frames and nearly 100 stickers",
        "Memory timeline by day and month",
        "Add friends by invite link or QR code",
        "Two-factor authentication, Google and Facebook sign-in",
      ],
    },
  },
  {
    id: "xuanno",
    title: { vi: "Website trung tâm tiếng Trung", en: "Chinese Language Centre Website" },
    team: solo,
    summary: {
      vi: "Giới thiệu khóa học bằng ba ngôn ngữ, có góc tự học và trang quản trị nội dung riêng.",
      en: "Courses presented in three languages, with a self-study corner and its own content admin.",
    },
    description: {
      vi: "Website trung tâm tiếng Trung, giới thiệu khóa học, lịch lớp và lộ trình HSK bằng tiếng Việt, tiếng Anh và tiếng Trung. Khách có thể luyện viết chữ Hán theo từng nét, nghe phát âm, đăng ký lớp và nhắn tin nhận tư vấn. Trung tâm tự sửa chữ, ảnh, khóa học, lịch lớp và trả lời khách trong trang quản trị.",
      en: "A website for a Chinese language centre that presents courses, class schedules and the HSK path in Vietnamese, English and Chinese. Visitors can practise Chinese characters stroke by stroke, listen to pronunciation, sign up for a class and message the centre for advice. Staff edit text, images, courses and schedules and reply to visitors from the admin area.",
    },
    period: "12/2026",
    link: "https://xnchinacenter.vercel.app",
    github: "https://github.com/Thwng21/chinacenter",
    tech: ["Next.js 16", "React 19", "MongoDB", "Redis", "CSS"],
    highlights: {
      vi: ["Tiếng Việt, Anh và Trung", "Luyện viết chữ Hán từng nét", "Lịch lớp và đăng ký trực tuyến"],
      en: ["Vietnamese, English and Chinese", "Stroke-by-stroke character practice", "Class schedule and online sign-up"],
    },
    features: {
      vi: [
        "Nội dung ba ngôn ngữ, chưa dịch thì hiện tiếng Việt",
        "Luyện viết chữ Hán theo thứ tự nét và nghe phát âm",
        "Lịch các lớp đang mở, đăng ký ngay trên trang",
        "Nhắn tin tư vấn hai chiều giữa khách và trung tâm",
        "Quản trị nội dung, hình ảnh, khóa học, cảm nhận và kết quả học viên",
        "Hoạt cảnh theo cuộn, đèn lồng đổi chế độ sáng và tối",
      ],
      en: [
        "Content in three languages, falling back to Vietnamese",
        "Character writing practice in stroke order, with audio",
        "Open class schedule with sign-up on the page",
        "Two-way messaging between visitors and the centre",
        "Admin area for content, images, courses, reviews and student results",
        "Scroll-driven scenes and a lantern that switches light and dark modes",
      ],
    },
  },
  {
    id: "gopark",
    title: "GoPark",
    team: { vi: "Nhóm 4 thành viên", en: "Team of 4" },
    summary: {
      vi: "Nền tảng đặt bãi đỗ xe thông minh: tìm bãi trống, đặt chỗ trước và quản lý xe bằng mã QR.",
      en: "A smart parking platform: find free spaces, book ahead and manage vehicles with QR codes.",
    },
    description: {
      vi: "Nền tảng đặt bãi đỗ xe thông minh, giúp người dùng tìm bãi trống theo khu vực, đặt chỗ nhanh và theo dõi trạng thái vào/ra theo thời gian thực. Dự án nhóm 4 thành viên.",
      en: "A smart parking platform that helps drivers find free spaces by area, book quickly and follow entry and exit status in real time. Built by a team of 4.",
    },
    period: "7/2025 – 12/2025",
    link: "https://gopark.id.vn",
    github: "https://github.com/boonboww/GoPark-FE",
    tech: ["Next.js", "Three.js", "Tailwind CSS", "Express", "MongoDB"],
    highlights: {
      vi: ["Tìm bãi đỗ theo vị trí", "Đặt chỗ theo khung giờ", "Theo dõi chỗ đỗ thời gian thực"],
      en: ["Find parking by location", "Book by time slot", "Live space tracking"],
    },
    features: {
      vi: [
        "Tìm bãi đỗ theo vị trí",
        "Đặt chỗ trước theo khung giờ",
        "Quản lý trạng thái chỗ đỗ theo thời gian thực",
        "Theo dõi lịch sử và chi phí đỗ xe",
      ],
      en: ["Find parking by location", "Book ahead by time slot", "Real-time space status", "Parking history and costs"],
    },
    process: [
      {
        phase: { vi: "Phân tích", en: "Analysis" },
        tasks: {
          vi: ["Xác định nghiệp vụ bãi đỗ xe", "Thiết kế luồng đặt chỗ", "Lập mô hình dữ liệu"],
          en: ["Defined parking operations", "Designed the booking flow", "Modelled the data"],
        },
      },
      {
        phase: { vi: "Xây dựng", en: "Build" },
        tasks: {
          vi: ["Phát triển frontend bằng Next.js", "Xây dựng backend bằng Express", "Tích hợp MongoDB và API"],
          en: ["Built the frontend with Next.js", "Built the backend with Express", "Integrated MongoDB and the API"],
        },
      },
      {
        phase: { vi: "Hoàn thiện", en: "Polish" },
        tasks: {
          vi: ["Tối ưu trải nghiệm đặt chỗ nhanh", "Kiểm thử tải và tối ưu truy vấn", "Đóng gói bản demo"],
          en: ["Streamlined quick booking", "Load-tested and tuned queries", "Packaged the demo"],
        },
      },
    ],
  },
  {
    id: "vanxequan",
    title: "VanXe Quán",
    team: solo,
    summary: {
      vi: "Website quán ăn full-stack: giới thiệu thực đơn, đặt bàn và quản lý món, bàn ăn.",
      en: "A full-stack restaurant website with a menu, table booking, and dish and table management.",
    },
    description: {
      vi: "Ứng dụng web full-stack cho quán ăn, gồm trang giới thiệu thực đơn, chức năng đặt bàn và khu vực quản lý món ăn, đồ uống, bàn ăn. Dự án cá nhân.",
      en: "A full-stack web app for a restaurant: a public menu, table booking, and an admin area for food, drinks and tables. A solo project.",
    },
    period: "11/2025 – 12/2025",
    link: "https://vanxequan.vercel.app/",
    github: "https://github.com/Thwng21/MyStore",
    tech: ["Next.js", "Three.js", "Express", "MongoDB"],
    highlights: {
      vi: ["Thực đơn và ưu đãi", "Đặt bàn trực tuyến", "Quản lý món và bàn ăn"],
      en: ["Menu and offers", "Online table booking", "Dish and table management"],
    },
    features: {
      vi: ["Giới thiệu thực đơn và ưu đãi", "Đặt bàn trực tuyến", "Quản lý món ăn và đồ uống", "Quản lý bàn ăn"],
      en: ["Menu and special offers", "Online table booking", "Food and drink management", "Table management"],
    },
  },
  {
    id: "portfolio",
    title: { vi: "Trang web giới thiệu", en: "This portfolio" },
    summary: {
      vi: "Portfolio cá nhân bạn đang xem, có hai ngôn ngữ, chế độ sáng/tối và mô hình góc làm việc 3D.",
      en: "The site you're looking at, with two languages, light and dark modes and a 3D workspace.",
    },
    description: {
      vi: "Website giới thiệu bản thân và dự án, xây dựng với React và Tailwind CSS, có tiếng Việt và tiếng Anh, chế độ sáng/tối và mô hình 3D chuyển động theo cuộn.",
      en: "A personal site for my work, built with React and Tailwind CSS, in Vietnamese and English, with light and dark modes and a 3D model driven by scrolling.",
    },
    period: { vi: "2025 – hiện tại", en: "2025 – present" },
    link: "https://thuong.vercel.app",
    tech: ["React", "Vite", "Tailwind CSS", "Three.js"],
    features: {
      vi: ["Tiếng Việt và tiếng Anh", "Chế độ sáng và tối", "Hiển thị tốt trên mọi kích thước màn hình", "Mô hình 3D chuyển động theo cuộn", "Trang trò chuyện hỏi đáp"],
      en: ["Vietnamese and English", "Light and dark modes", "Works on every screen size", "Scroll-driven 3D model", "Question-and-answer chat page"],
    },
    process: [
      {
        phase: { vi: "Thiết kế", en: "Design" },
        tasks: {
          vi: ["Phác thảo wireframe", "Thiết kế UI/UX trên Figma", "Lựa chọn màu sắc và kiểu chữ"],
          en: ["Sketched wireframes", "Designed the UI/UX in Figma", "Chose colours and type"],
        },
      },
      {
        phase: { vi: "Phát triển", en: "Development" },
        tasks: {
          vi: ["Xây dựng giao diện với React", "Triển khai chế độ tối", "Tích hợp mô hình 3D"],
          en: ["Built the interface with React", "Added dark mode", "Integrated the 3D model"],
        },
      },
      {
        phase: { vi: "Hoàn thiện", en: "Polish" },
        tasks: {
          vi: ["Tối ưu hiệu suất", "Kiểm thử trên nhiều trình duyệt", "Triển khai lên Vercel"],
          en: ["Optimised performance", "Tested across browsers", "Deployed to Vercel"],
        },
      },
    ],
  },
  {
    id: "chat-ai",
    title: { vi: "Ứng dụng Chat AI", en: "AI Chat App" },
    summary: {
      vi: "Trợ lý AI phản hồi theo dữ liệu cá nhân, tích hợp Claude API qua OpenRouter.",
      en: "An AI assistant that answers from personal data, using the Claude API through OpenRouter.",
    },
    description: {
      vi: "Trợ lý AI có thể phản hồi theo dữ liệu cá nhân, tích hợp Claude API thông qua OpenRouter với giao diện chat quen thuộc.",
      en: "An AI assistant that can answer from personal data, using the Claude API through OpenRouter behind a familiar chat interface.",
    },
    period: "2024",
    tech: ["React", "Node.js", "Express", "OpenRouter"],
    features: {
      vi: ["Phản hồi dạng streaming", "Lưu lịch sử trò chuyện", "Tùy chỉnh phong cách trả lời", "Hỗ trợ Markdown"],
      en: ["Streaming replies", "Saved chat history", "Adjustable reply style", "Markdown support"],
    },
    process: [
      {
        phase: { vi: "Nghiên cứu", en: "Research" },
        date: "11/2023 – 12/2023",
        tasks: { vi: ["Khảo sát các API AI có sẵn", "Thử nghiệm với Claude API"], en: ["Surveyed available AI APIs", "Experimented with the Claude API"] },
      },
      {
        phase: { vi: "Bản đầu tiên", en: "First version" },
        date: "01/2024 – 02/2024",
        tasks: {
          vi: ["Xây dựng giao diện chat cơ bản", "Kết nối API backend", "Triển khai chat streaming"],
          en: ["Built the basic chat interface", "Connected the backend API", "Added streaming"],
        },
      },
      {
        phase: { vi: "Mở rộng", en: "Expansion" },
        date: { vi: "Từ 03/2024", en: "From 03/2024" },
        tasks: {
          vi: ["Thêm tính năng lưu lịch sử", "Tích hợp Markdown", "Tối ưu tốc độ phản hồi"],
          en: ["Added saved history", "Integrated Markdown", "Improved response speed"],
        },
      },
    ],
  },
  {
    id: "mobile-ui",
    title: { vi: "Giao diện Mobile App", en: "Mobile App UI" },
    summary: {
      vi: "Thiết kế UI mobile đầu tay với phong cách tối giản và chuyển động mượt mà.",
      en: "My first mobile UI design, minimal in style with smooth motion.",
    },
    description: {
      vi: "Thiết kế UI mobile đầu tiên, tập trung vào trải nghiệm người dùng với phong cách tối giản, chuyển động mượt mà và các tương tác nhỏ.",
      en: "My first mobile UI design, focused on user experience with a minimal style, smooth motion and small interactions.",
    },
    period: "2024",
    tech: ["React Native", "Figma", "Lottie", "Firebase"],
    features: {
      vi: ["Chế độ tối", "Chuyển động theo cử chỉ", "Tương tác nhỏ có phản hồi", "Chuyển động mượt 60 FPS"],
      en: ["Dark mode", "Gesture-driven motion", "Responsive micro-interactions", "Smooth 60 FPS animation"],
    },
    process: [
      {
        phase: { vi: "Ý tưởng", en: "Concept" },
        date: "09/2023",
        tasks: {
          vi: ["Nghiên cứu xu hướng thiết kế", "Phác thảo ý tưởng chính", "Lên moodboard cảm hứng"],
          en: ["Researched design trends", "Sketched the main ideas", "Built a moodboard"],
        },
      },
      {
        phase: { vi: "Thiết kế", en: "Design" },
        date: "10/2023 – 11/2023",
        tasks: {
          vi: ["Thiết kế wireframe", "Xây dựng design system", "Tạo prototype chuyển động"],
          en: ["Designed wireframes", "Built a design system", "Made motion prototypes"],
        },
      },
      {
        phase: { vi: "Triển khai", en: "Build" },
        date: "12/2023 – 02/2024",
        tasks: {
          vi: ["Viết giao diện với React Native", "Tích hợp Lottie", "Kiểm thử trên nhiều thiết bị"],
          en: ["Built the UI with React Native", "Integrated Lottie", "Tested on several devices"],
        },
      },
    ],
  },
];
