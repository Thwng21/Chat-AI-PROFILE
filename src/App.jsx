import { Suspense, lazy, useEffect } from "react";
import { BrowserRouter as Router, Navigate, Route, Routes, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";

const Chat = lazy(() => import("./pages/Chat"));
const Aboutme = lazy(() => import("./pages/Aboutme"));

// Cuộn tới mục trên URL (vd. /#du-an), hoặc về đầu trang khi đổi trang
const ScrollManager = () => {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    const target = hash && document.getElementById(decodeURIComponent(hash.slice(1)));
    if (target) target.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash, key]);
  return null;
};

const App = () => (
  <Router>
    <Header />
    <Suspense fallback={<div className="min-h-dvh" />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/about" element={<Aboutme />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
    <Footer />
    <ScrollManager />
  </Router>
);

export default App;
