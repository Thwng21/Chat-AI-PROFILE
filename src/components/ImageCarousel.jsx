import { useState } from "react";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";
import { useText } from "../i18n/language";
import { ui } from "../i18n/ui";

const ImageCarousel = ({ images, alt }) => {
  const t = useText(ui.common);
  const [index, setIndex] = useState(0);
  if (!images.length) return null;
  const step = (delta) => setIndex((i) => (i + delta + images.length) % images.length);

  return (
    <div className="border-b border-line bg-subtle">
      <img
        src={images[index]}
        alt={`${alt}, ${t.image} ${index + 1}`}
        className="mx-auto aspect-[16/10] max-h-[55dvh] w-full object-contain"
      />
      {images.length > 1 && (
        <div className="flex items-center justify-center gap-3 border-t border-line bg-surface py-1">
          <button type="button" className="btn-icon" onClick={() => step(-1)} aria-label={t.previous}>
            <LuChevronLeft />
          </button>
          <span className="min-w-12 text-center text-sm tabular-nums text-muted" aria-live="polite">
            {index + 1} / {images.length}
          </span>
          <button type="button" className="btn-icon" onClick={() => step(1)} aria-label={t.next}>
            <LuChevronRight />
          </button>
        </div>
      )}
    </div>
  );
};

export default ImageCarousel;
