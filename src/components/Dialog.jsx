import { useEffect, useRef } from "react";

// Bọc thẻ <dialog> của trình duyệt: tự giữ focus bên trong và đóng bằng phím Esc.
const Dialog = ({ label, className = "modal", onClose, onKeyDown, children }) => {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
      dialog.close();
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      className={className}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => e.target === ref.current && onClose()}
      onKeyDown={onKeyDown}
    >
      {children}
    </dialog>
  );
};

export default Dialog;
