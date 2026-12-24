// Màu lấy từ biến CSS trong src/index.css nên tự đổi theo chế độ sáng/tối.
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    fontFamily: {
      sans: ['"Be Vietnam Pro"', "system-ui", "-apple-system", '"Segoe UI"', "sans-serif"],
      mono: ["ui-monospace", "Consolas", "monospace"],
    },
    extend: {
      // Đủ rộng và đủ cao để ghim thẻ dự án xếp chồng khi cuộn
      screens: { stack: { raw: "(min-width: 768px) and (min-height: 620px)" }, tall: { raw: "(min-width: 768px) and (min-height: 820px)" }, phone: { raw: "(max-width: 767px), (max-height: 500px) and (pointer: coarse)" } },
      colors: {
        canvas: token("canvas"),
        surface: token("surface"),
        subtle: token("subtle"),
        ink: token("ink"),
        muted: token("muted"),
        line: token("line"),
        accent: token("accent"),
        "on-accent": token("on-accent"),
      },
    },
  },
  plugins: [],
};
