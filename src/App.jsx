import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Services from "./pages/Services.jsx";
import Blog from "./pages/Blog.jsx";
import PostDetails from "./pages/PostDetails.jsx";
import Contact from "./pages/Contact.jsx";

function ScrollTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

export default function App() {
  return (
    <div className="flex min-h-screen min-w-80 flex-col bg-[#0a0a0f] bg-[radial-gradient(55rem_28rem_at_85%_-8%,rgba(34,211,238,0.11),transparent_70%),radial-gradient(45rem_26rem_at_5%_6%,rgba(129,140,248,0.10),transparent_70%)] font-['IBM_Plex_Sans_Arabic',system-ui,sans-serif] leading-relaxed text-zinc-100 antialiased selection:bg-cyan-400/30">
      <ScrollTop />
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:id" element={<PostDetails />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
