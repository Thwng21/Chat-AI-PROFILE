import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Header from "../components/Header";
import SmartChatbot from "../components/SmartChatbot";
import { FaArrowLeft, FaRobot, FaComments, FaBrain, FaHeart } from "react-icons/fa";

const Chat = ({ darkMode, toggleTheme }) => {
  const [showChat, setShowChat] = useState(false);

  return (
    <div className="min-h-screen bg-[#f5f5f3] dark:bg-[#111827] text-black dark:text-white transition-colors duration-300 relative overflow-hidden">
      <Header darkMode={darkMode} toggleTheme={toggleTheme} />
      
      <div className="pt-24 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="container mx-auto px-6 py-20 text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
            className="mb-8"
          >
            <div className="inline-flex items-center justify-center w-24 h-24 bg-stone-900 rounded-full shadow-xl shadow-stone-300">
              <FaBrain className="text-4xl text-white" />
            </div>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-5xl md:text-7xl font-bold text-stone-900 dark:text-stone-100 mb-6"
          >
            Trò Chuyện Với AI
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-xl text-stone-600 dark:text-stone-300 max-w-2xl mx-auto mb-8"
          >
            Khám phá thế giới của <span className="font-bold text-stone-900 dark:text-stone-100">Thân Thương</span> thông qua cuộc trò chuyện với AI assistant thông minh!
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12"
          >
            <div className="bg-white/90 dark:bg-[#1f2937] backdrop-blur-sm rounded-2xl p-6 border border-stone-200 dark:border-stone-700 shadow-sm">
              <FaRobot className="text-3xl text-stone-800 dark:text-stone-100 mb-4 mx-auto" />
              <h3 className="font-bold text-lg mb-2 text-stone-900 dark:text-stone-100">4 Tính Cách AI</h3>
              <p className="text-sm text-stone-600 dark:text-stone-300">
                Thân thiện, Sáng tạo, Kỹ thuật, Sinh viên
              </p>
            </div>
            
            <div className="bg-white/90 dark:bg-[#1f2937] backdrop-blur-sm rounded-2xl p-6 border border-stone-200 dark:border-stone-700 shadow-sm">
              <FaComments className="text-3xl text-stone-800 dark:text-stone-100 mb-4 mx-auto" />
              <h3 className="font-bold text-lg mb-2 text-stone-900 dark:text-stone-100">Voice Input</h3>
              <p className="text-sm text-stone-600 dark:text-stone-300">
                Nói chuyện bằng giọng nói và nghe AI trả lời
              </p>
            </div>
            
            <div className="bg-white/90 dark:bg-[#1f2937] backdrop-blur-sm rounded-2xl p-6 border border-stone-200 dark:border-stone-700 shadow-sm">
              <FaHeart className="text-3xl text-stone-700 dark:text-stone-100 mb-4 mx-auto" />
              <h3 className="font-bold text-lg mb-2 text-stone-900 dark:text-stone-100">Cá Nhân Hóa</h3>
              <p className="text-sm text-stone-600 dark:text-stone-300">
                AI hiểu sâu về Thân Thương và trả lời chính xác
              </p>
            </div>
          </motion.div>
          
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1, type: "spring", stiffness: 100 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowChat(true)}
            className="inline-flex items-center space-x-3 bg-stone-900 text-white font-bold py-4 px-8 rounded-2xl shadow-xl shadow-stone-300 hover:bg-stone-700 transition-all duration-300"
          >
            <FaRobot className="text-xl" />
            <span className="text-lg">Bắt Đầu Trò Chuyện</span>
          </motion.button>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="fixed top-20 left-4 z-40"
        >
          <Link
            to="/"
            className="inline-flex items-center space-x-2 bg-white/90 dark:bg-[#1f2937] backdrop-blur-sm px-4 py-2 rounded-xl border border-stone-200 dark:border-stone-700 hover:bg-stone-50 dark:hover:bg-stone-800 transition-all duration-300 text-stone-800 dark:text-stone-100"
          >
            <FaArrowLeft className="text-sm" />
            <span className="text-sm font-medium">Về Trang Chủ</span>
          </Link>
        </motion.div>
      </div>
      
      {showChat && <SmartChatbot onClose={() => setShowChat(false)} />}
    </div>
  );
};

export default Chat;