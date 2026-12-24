import { motion as Motion, useTransform } from "framer-motion";

const Word = ({ progress, range, from, children }) => {
  const opacity = useTransform(progress, range, [from, 1]);
  return <Motion.span style={{ opacity }}>{children} </Motion.span>;
};

// Từng chữ hiện dần theo tiến độ cuộn (progress chạy từ 0 đến 1)
const ScrollWords = ({ progress, text, from = 0.15, className }) => {
  const words = text.split(" ");
  return (
    <p key={text} className={className}>
      {words.map((word, i) => (
        <Word key={i} progress={progress} from={from} range={[i / (words.length + 2), (i + 3) / (words.length + 2)]}>
          {word}
        </Word>
      ))}
    </p>
  );
};

export default ScrollWords;
