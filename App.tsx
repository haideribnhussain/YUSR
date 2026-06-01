/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState, MouseEvent, lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";

// Lazy-loaded visual modules for high-speed page transition splitting
const Home = lazy(() => import("./pages/Home"));
const ServiceDetail = lazy(() => import("./pages/ServiceDetail"));
const WhoWeAre = lazy(() => import("./pages/WhoWeAre"));
const Blog = lazy(() => import("./pages/Blog"));
const BookCall = lazy(() => import("./pages/BookCall"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const NotFound = lazy(() => import("./pages/NotFound"));

// Dark themed loading spinner component for Suspense transitions
const LoadingSpinner = () => (
  <div className="flex items-center justify-center min-h-[75vh] bg-[#111111] text-white">
    <div className="relative w-11 h-11 flex items-center justify-center">
      <div className="absolute inset-0 rounded-full border-2 border-white/5"></div>
      <div className="absolute inset-0 rounded-full border-t-2 border-blue-500 animate-spin"></div>
    </div>
  </div>
);

// Custom Cursor Component
const CustomCursor = () => {
  // Prevent custom cursor rendering on devices that do not support hover (touch devices)
  if (typeof window !== "undefined" && window.matchMedia("(hover: none)").matches) {
    return null;
  }

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth movement with springs
  const springConfig = { damping: 25, stiffness: 450 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  const [isHovering, setIsHovering] = useState(false);
  const [showSystemCursor, setShowSystemCursor] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: any) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      
      const target = e.target as HTMLElement;
      if (!target) return;
      
      // Check if hovering interactive elements
      const isInteractive = !!target.closest('a, button, [role="button"]');
      setIsHovering(isInteractive);
      
      // Specifically check if in the sub-header for system cursor
      const isInSubHeader = !!target.closest('.sub-header-option');
      setShowSystemCursor(isInSubHeader);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <>
      {/* Outer Ring */}
      <motion.div
        className="fixed top-0 left-0 w-16 h-16 border border-white/20 rounded-full pointer-events-none z-[9999] mix-blend-difference"
        animate={{ 
          scale: isHovering ? 1.5 : 1,
          borderColor: isHovering ? "rgba(255,255,255,0.4)" : "rgba(255,255,255,0.2)",
          opacity: showSystemCursor ? 0 : 1 
        }}
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <motion.div 
          className="absolute inset-2 rounded-full bg-blue-600/10 blur-[4px]"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.div>
      
      {/* Inner Dot */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-white rounded-full pointer-events-none z-[9999] mix-blend-difference"
        animate={{ opacity: showSystemCursor ? 0 : 1 }}
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      />
    </>
  );
};

// Scroll to top helper
const ScrollToTop = () => {
    const { pathname } = useLocation();
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);
    return null;
};

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen bg-[#111111] text-white font-sans selection:bg-blue-500/30 overflow-x-hidden md:cursor-none">
        <CustomCursor />
        <Header />
        
        {/* React Suspense wrapping entire page transitions with loaders */}
        <Suspense fallback={<LoadingSpinner />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/service/:id" element={<ServiceDetail />} />
            <Route path="/who-we-are" element={<WhoWeAre />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/book-call" element={<BookCall />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>

        <Footer />

        {/* Decorative Gradient Overlay */}
        <div className="fixed inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-blue-600/5 blur-[120px] rounded-full -mr-64 -mt-64"></div>
          <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-neutral-900/20 blur-[120px] rounded-full -ml-32 -mb-32"></div>
        </div>
      </div>
    </BrowserRouter>
  );
}
