import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FaSun,
  FaMoon,
  FaBars,
  FaHome,
  FaComments,
  FaInfoCircle,
} from "react-icons/fa";
import { RiAccountPinBoxFill } from "react-icons/ri";

const Header = ({ darkMode, toggleTheme }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [time, setTime] = useState(new Date());

  const toggleMenu = () => setMenuOpen(!menuOpen);

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (date) =>
    date.toLocaleTimeString("vi-VN", { hour12: false });

  return (
    <header className="bg-white/90 dark:bg-[#111827]/90 backdrop-blur-sm shadow-[0_10px_30px_rgba(15,23,42,0.06)] fixed z-[1000] top-0 left-0 w-full px-4 py-3 flex justify-between items-center transition-colors duration-300 font-sans border-b border-stone-200 dark:border-stone-700">
      <h1 className="flex items-center gap-2 text-xl font-bold text-stone-900 dark:text-stone-100 cursor-pointer">
        <Link
          to="/"
          className="flex items-center gap-1 transition hover:text-stone-700 dark:hover:text-stone-300"
        >
          <RiAccountPinBoxFill className="text-2xl" /> ThuongDev
        </Link>
      </h1>

      <nav className="items-center hidden space-x-6 text-sm font-medium text-stone-700 dark:text-stone-200 md:flex">
        <Link to="/" className="flex items-center gap-1 hover:text-stone-900 dark:hover:text-white transition-colors">
          <FaHome /> Trang chủ
        </Link>
        <Link to="/chat" className="flex items-center gap-1 hover:text-stone-900 dark:hover:text-white transition-colors">
          <FaComments /> Chat
        </Link>
        <Link to="/about" className="flex items-center gap-1 hover:text-stone-900 dark:hover:text-white transition-colors">
          <FaInfoCircle /> Thông tin
        </Link>
      </nav>

      <div className="flex items-center gap-4">
        <span className="font-mono text-xs text-stone-600 dark:text-stone-300 sm:text-sm">
          🕒 {formatTime(time)}
        </span>

        <button onClick={toggleTheme} className="text-xl transition-transform hover:scale-110 text-stone-800 dark:text-stone-100">
          {darkMode ? (
            <FaSun className="text-amber-400" />
          ) : (
            <FaMoon className="text-stone-800 dark:text-stone-100" />
          )}
        </button>

        <button onClick={toggleMenu} className="text-xl text-stone-700 dark:text-stone-200 md:hidden">
          <FaBars />
        </button>
      </div>

      {menuOpen && (
        <div className="absolute top-16 right-4 bg-white dark:bg-[#1f2937] shadow-xl rounded-xl p-4 space-y-3 md:hidden text-stone-700 dark:text-stone-200 text-sm font-medium w-44 border border-stone-200 dark:border-stone-700">
          <Link to="/" className="flex items-center gap-2 hover:text-stone-900 dark:hover:text-white" onClick={() => setMenuOpen(false)}>
            <FaHome /> Trang chủ
          </Link>
          <Link to="/chat" className="flex items-center gap-2 hover:text-stone-900 dark:hover:text-white" onClick={() => setMenuOpen(false)}>
            <FaComments /> Chat
          </Link>
          <Link to="/about" className="flex items-center gap-2 hover:text-stone-900 dark:hover:text-white" onClick={() => setMenuOpen(false)}>
            <FaInfoCircle /> Thông tin
          </Link>
        </div>
      )}
    </header>
  );
};

export default Header;
