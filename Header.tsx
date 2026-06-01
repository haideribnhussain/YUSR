import { Link } from "react-router-dom";
import { Facebook, Instagram, Linkedin, Youtube, Mail, Phone, MapPin, ChevronDown, Menu, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const TikTokIcon = () => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2.5" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className="w-4 h-4"
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

const SocialIcons = () => (
    <div className="flex items-center space-x-5">
      <a href="https://facebook.com/yusragency" className="text-white/40 hover:text-white transition-colors sub-header-option" id="social-facebook" target="_blank" rel="noopener noreferrer"><Facebook size={16} /></a>
      <a href="https://instagram.com/yusragency" className="text-white/40 hover:text-white transition-colors sub-header-option" id="social-instagram" target="_blank" rel="noopener noreferrer"><Instagram size={16} /></a>
      <a href="https://tiktok.com/@yusragency" className="text-white/40 hover:text-white transition-colors sub-header-option" id="social-tiktok" target="_blank" rel="noopener noreferrer"><TikTokIcon /></a>
      <a href="https://linkedin.com/company/yusragency" className="text-white/40 hover:text-white transition-colors sub-header-option" id="social-linkedin" target="_blank" rel="noopener noreferrer"><Linkedin size={16} /></a>
      <a href="https://youtube.com/@yusragency" className="text-white/40 hover:text-white transition-colors sub-header-option" id="social-youtube" target="_blank" rel="noopener noreferrer"><Youtube size={16} /></a>
    </div>
);

const Header = () => {
  const [showMegaMenu, setShowMegaMenu] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Fixed Part: Only YUSAR + Hamburger icon on mobile */}
      <header className="fixed top-0 left-0 w-full z-50 bg-[#111111]/95 backdrop-blur-md border-b border-white/5 h-16 flex items-center justify-between md:justify-center px-6 md:px-12 font-display">
        {/* Placeholder for left-side spacing on mobile so title is centered or nicely aligned */}
        <div className="w-8 md:hidden"></div>

        <Link 
          to="/" 
          onClick={() => setMobileMenuOpen(false)}
          className="text-3xl font-black tracking-tighter uppercase select-none text-blue-500 sub-header-option md:absolute md:left-1/2 md:-translate-x-1/2"
        >
          YUSR
        </Link>

        {/* Hamburger Menu Icon (3 lines) on mobile */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-white hover:text-blue-500 transition-colors p-2 rounded-lg bg-neutral-900 border border-white/5 flex items-center justify-center sub-header-option"
          aria-label="Toggle Menu"
          id="hamburger-menu-toggle"
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      {/* Spacer for fixed header */}
      <div className="h-16"></div>

      {/* Scrollable Strip (hidden on mobile, shown on desktop) */}
      <div className="hidden md:block relative z-40 w-full bg-[#1c1c1c] border-b border-white/5 py-3 px-4 md:px-6 font-display">
        <div className="w-full flex items-center justify-center relative min-h-[52px]">
          <div className="flex items-center space-x-10 md:space-x-14">
            <Link to="/" className="text-[14px] uppercase tracking-[0.15em] font-black sub-header-option text-blue-500 hover:text-white transition-colors">Home</Link>
            
            {/* SERVICES LOCAL DROPDOWN CONTAINER */}
            <div 
              className="relative py-2"
              onMouseEnter={() => setShowMegaMenu(true)}
              onMouseLeave={() => setShowMegaMenu(false)}
            >
              <button 
                className="flex items-center gap-1.5 text-[14px] uppercase tracking-[0.15em] font-black sub-header-option text-blue-400/90 hover:text-blue-500 transition-colors cursor-pointer font-display"
              >
                Services <ChevronDown size={14} strokeWidth={3} className="text-blue-500/80" />
              </button>
              
              <AnimatePresence>
                {showMegaMenu && (
                  <motion.div 
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-1 w-[320px] bg-[#1a1a1a] border border-white/10 rounded-xl shadow-2xl py-3 z-50 text-left"
                  >
                    <div className="flex flex-col font-display">
                      <Link 
                        to="/service/shopify" 
                        onClick={() => setShowMegaMenu(false)} 
                        className="px-5 py-2.5 text-[13.5px] font-bold text-white hover:text-blue-400 hover:bg-neutral-800 transition-all uppercase tracking-tight"
                      >
                        Shopify Store Management
                      </Link>
                      <Link 
                        to="/service/ebay" 
                        onClick={() => setShowMegaMenu(false)} 
                        className="px-5 py-2.5 text-[13.5px] font-bold text-white hover:text-blue-400 hover:bg-neutral-800 transition-all uppercase tracking-tight"
                      >
                        Ebay Store Management
                      </Link>
                      <Link 
                        to="/service/digital-marketing" 
                        onClick={() => setShowMegaMenu(false)} 
                        className="px-5 py-2.5 text-[13.5px] font-bold text-white hover:text-blue-400 hover:bg-neutral-800 transition-all uppercase tracking-tight"
                      >
                        Digital Marketing Solutions
                      </Link>
                      <Link 
                        to="/service/ebay-ppc" 
                        onClick={() => setShowMegaMenu(false)} 
                        className="px-5 py-2.5 text-[13.5px] font-bold text-white hover:text-blue-400 hover:bg-neutral-800 transition-all uppercase tracking-tight"
                      >
                        Ebay PPC Management
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link to="/who-we-are" className="text-[14px] uppercase tracking-[0.15em] font-black sub-header-option text-blue-400/90 hover:text-blue-500 transition-colors">Who We Are</Link>
            <Link to="/blog" className="text-[14px] uppercase tracking-[0.15em] font-black sub-header-option text-blue-400/90 hover:text-blue-500 transition-colors">Blog</Link>
          </div>
          
          {/* Exact right side: Book a Call & Social icons directly above it */}
          <div className="absolute right-0 flex flex-col items-end space-y-4 py-1">
            <SocialIcons />
            <Link 
              to="/book-call" 
              className="inline-block bg-blue-500 hover:bg-blue-600 text-white font-black py-1.5 px-4.5 rounded-lg text-[11px] uppercase tracking-wider transition-all shadow-md shadow-blue-500/10 hover:shadow-blue-500/20 text-center font-display"
            >
              Book a Call Now
            </Link>
          </div>
        </div>
      </div>

      {/* Fullmobile overlay navigation (3 lines clicked) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden w-full bg-[#1c1c1c] border-b border-white/10 overflow-hidden relative z-40 font-space"
          >
            <div className="p-8 flex flex-col space-y-8 select-none">
              {/* Primary Links */}
              <div className="flex flex-col space-y-4 border-b border-white/5 pb-6">
                <Link 
                  to="/" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg uppercase tracking-wider font-extrabold text-blue-500"
                >
                  Home
                </Link>
                <Link 
                  to="/who-we-are" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg uppercase tracking-wider font-extrabold text-white/80 hover:text-blue-400"
                >
                  Who We Are
                </Link>
                <Link 
                  to="/blog" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg uppercase tracking-wider font-extrabold text-white/80 hover:text-blue-400"
                >
                  Our Blog
                </Link>
              </div>

              {/* Services Sub-Links */}
              <div className="flex flex-col space-y-3">
                <span className="text-[11px] uppercase tracking-[0.3em] font-black text-blue-500/65 font-display">Services Directory</span>
                <Link 
                  to="/service/shopify" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm font-semibold text-white/60 hover:text-blue-400"
                >
                  Shopify Store Management
                </Link>
                <Link 
                  to="/service/ebay" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm font-semibold text-white/60 hover:text-blue-400"
                >
                  Ebay Store Management
                </Link>
                <Link 
                  to="/service/digital-marketing" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm font-semibold text-white/60 hover:text-blue-400"
                >
                  Digital Marketing Solutions
                </Link>
                <Link 
                  to="/service/ebay-ppc" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm font-semibold text-white/60 hover:text-blue-400"
                >
                  Ebay PPC Management
                </Link>
              </div>

              {/* CTA & Contact info */}
              <div className="pt-4 border-t border-white/5 flex flex-col space-y-4">
                <Link 
                  to="/book-call" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center bg-blue-500 text-white font-bold py-3 rounded-xl uppercase tracking-wider text-xs font-display"
                >
                  Book a Call
                </Link>
                <div className="flex flex-col space-y-2 text-xs text-white/40 leading-relaxed font-light">
                  <span>+923176860503</span>
                  <span>info.yusr@gmail.com</span>
                  <span className="leading-tight">MOH Chandawala Nai Eid Gah Road Jhang Sadar</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
