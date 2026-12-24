import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { LuEye } from "react-icons/lu";
import { useLanguage, useText } from "../i18n/language";
import { ui } from "../i18n/ui";

// Mỗi lần mở trang hoặc chuyển sang trang khác tính là 1 lượt xem
const ViewCount = () => {
  const { pathname } = useLocation();
  const { lang } = useLanguage();
  const { views } = useText(ui).footer;
  const [value, setValue] = useState(null);

  useEffect(() => {
    // Chờ một chút để đường dẫn bị chuyển hướng không bị đếm hai lần
    const timer = setTimeout(async () => {
      try {
        const response = await fetch("/api/views", { method: "POST" });
        if (!response.ok) return;
        const { value: next } = await response.json();
        setValue((current) => Math.max(current ?? 0, next));
      } catch {
        // Không đếm được thì giữ số cũ, hoặc không hiện gì
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [pathname]);

  if (value === null) return null;
  return (
    <p className="flex items-center gap-2 font-medium">
      <LuEye aria-hidden="true" className="h-5 w-5" />
      <span>
        <span className="tabular-nums">{value.toLocaleString(lang === "en" ? "en-US" : "vi-VN")}</span> {views}
      </span>
    </p>
  );
};

export default ViewCount;
