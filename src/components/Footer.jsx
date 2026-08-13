// src/components/Footer.jsx
import { FaFacebookF, FaInstagram, FaGithub, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#f3f3f1] dark:bg-[#111827] text-stone-700 dark:text-stone-200 border-t border-stone-200 dark:border-stone-700 px-6 py-10 mt-20">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        <div>
          <h3 className="text-lg font-semibold text-stone-900 dark:text-stone-100 mb-3">
            Liên hệ
          </h3>

          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <FaPhoneAlt className="text-stone-600 dark:text-stone-300" />
              <p className="text-sm text-stone-700 dark:text-stone-300">
                0903129370
              </p>
            </div>

            <div className="flex items-center gap-3">
              <FaEnvelope className="text-stone-600 dark:text-stone-300" />
              <a
                href="mailto:thuong215204@gmail.com"
                className="text-sm text-stone-700 dark:text-stone-300 hover:text-stone-900 dark:hover:text-stone-100 transition-colors"
              >
                thuong215204@gmail.com
              </a>
            </div>

            <div className="flex items-center gap-3">
              <FaEnvelope className="text-stone-600 dark:text-stone-300" />
              <a
                href="mailto:thuong.itwork@gmail.com"
                className="text-sm text-stone-700 dark:text-stone-300 hover:text-stone-900 dark:hover:text-stone-100 transition-colors"
              >
                thuong.itwork@gmail.com
              </a>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-stone-900 dark:text-stone-100 mb-3">Người phát triển</h3>
          <p className="text-sm">Phạm Hữu Thân Thương</p>
          <p className="text-sm mt-1">Front-End Developer</p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-stone-900 dark:text-stone-100 mb-3">Liên kết</h3>
          <ul className="text-sm space-y-2">
            <li>
              <a href="https://github.com/Thwng21" target="_blank" rel="noreferrer" className="hover:text-stone-900 dark:hover:text-white">GitHub</a>
            </li>
            <li>
              <a href="https://www.facebook.com/pham.huu.than.thuong" target="_blank" rel="noreferrer" className="hover:text-stone-900 dark:hover:text-white">Facebook</a>
            </li>
            <li>
              <a href="https://instagram.com/thuong215204" target="_blank" rel="noreferrer" className="hover:text-stone-900 dark:hover:text-white">Instagram</a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-stone-900 dark:text-stone-100 mb-3">Kết nối mạng xã hội</h3>
          <div className="flex gap-4 text-xl">
            <a href="https://www.facebook.com/pham.huu.than.thuong" target="_blank" rel="noreferrer" className="hover:text-stone-900 dark:hover:text-white"><FaFacebookF /></a>
            <a href="https://instagram.com/thuong215204" target="_blank" rel="noreferrer" className="hover:text-stone-900 dark:hover:text-white"><FaInstagram /></a>
            <a href="https://github.com/Thwng21" target="_blank" rel="noreferrer" className="hover:text-stone-900 dark:hover:text-white"><FaGithub /></a>
          </div>
        </div>
      </div>

      <div className="mt-10 text-center text-sm text-stone-500">
        © {new Date().getFullYear()} Phạm Hữu Thân Thương. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;