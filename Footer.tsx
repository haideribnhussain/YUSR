import { Link } from "react-router-dom";
import { Facebook, Instagram, Linkedin, Youtube, Mail, Phone, MapPin } from "lucide-react";

const TikTokIcon = () => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className="w-4 h-4"
  >
    <path d="M12.29 1.5a1.5 1.5 0 0 0-.29 0l-.3.06A6.16 6.16 0 0 1 6.5 6.5a1.5 1.5 0 0 0-3 0 9.14 9.14 0 0 0 11.23 8.9V21a1.5 1.5 0 0 0 3 0V9.81A9.15 9.15 0 0 0 21 6.5a1.5 1.5 0 0 0-3 0 6.13 6.13 0 0 1-5.71-5z" />
  </svg>
);

const SocialIcons = () => (
    <div className="flex items-center space-x-4">
      <a href="https://facebook.com/yusragency" className="w-10 h-10 rounded-full bg-neutral-900 border border-white hover:border-blue-450 flex items-center justify-center text-white hover:text-blue-400 transition-all sub-header-option" id="footer-social-facebook" target="_blank" rel="noopener noreferrer">
        <Facebook size={16} />
      </a>
      <a href="https://instagram.com/yusragency" className="w-10 h-10 rounded-full bg-neutral-900 border border-white hover:border-blue-450 flex items-center justify-center text-white hover:text-blue-400 transition-all sub-header-option" id="footer-social-instagram" target="_blank" rel="noopener noreferrer">
        <Instagram size={16} />
      </a>
      <a href="https://tiktok.com/@yusragency" className="w-10 h-10 rounded-full bg-neutral-900 border border-white hover:border-blue-450 flex items-center justify-center text-white hover:text-blue-400 transition-all sub-header-option" id="footer-social-tiktok" target="_blank" rel="noopener noreferrer">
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
      </a>
      <a href="https://linkedin.com/company/yusragency" className="w-10 h-10 rounded-full bg-neutral-900 border border-white hover:border-blue-450 flex items-center justify-center text-white hover:text-blue-400 transition-all sub-header-option" id="footer-social-linkedin" target="_blank" rel="noopener noreferrer">
        <Linkedin size={16} />
      </a>
      <a href="https://youtube.com/@yusragency" className="w-10 h-10 rounded-full bg-neutral-900 border border-white hover:border-blue-450 flex items-center justify-center text-white hover:text-blue-400 transition-all sub-header-option" id="footer-social-youtube" target="_blank" rel="noopener noreferrer">
        <Youtube size={16} />
      </a>
    </div>
);

const Footer = () => {
  return (
    <footer className="bg-[#111111] border-t border-white/5 pt-24 pb-12 px-8 md:px-16 lg:px-24 font-space relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-600/5 blur-[120px] rounded-full pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 pb-16 border-b border-white/5">
        {/* Column 1: Brand details */}
        <div className="flex flex-col space-y-6">
          <Link to="/" className="text-3xl font-black tracking-tighter uppercase text-blue-500 font-display sub-header-option">
            YUSR
          </Link>
          <p className="text-sm text-white leading-relaxed font-light max-w-xs">
            Accelerating digital scale-ups and maximizing marketplace profitability for global ecommerce brands with surgical precision.
          </p>
          <div className="pt-2">
            <SocialIcons />
          </div>
          <div className="pt-2">
            <Link to="/book-call" className="inline-block bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-xl text-xs uppercase tracking-wider transition-all shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20 sub-header-option font-display text-center">
              Book a Call Now
            </Link>
          </div>
        </div>

        {/* Column 2: Our Services */}
        <div className="flex flex-col space-y-6">
          <h4 className="text-[12px] font-black uppercase tracking-[0.25em] text-white border-b border-white/5 pb-3 font-display">
            Our Services
          </h4>
          <ul className="flex flex-col space-y-3">
            <li>
              <Link to="/service/shopify" className="text-sm text-white hover:text-blue-400 hover:pl-1 transition-all sub-header-option">
                Shopify Store Management
              </Link>
            </li>
            <li>
              <Link to="/service/ebay" className="text-sm text-white hover:text-blue-400 hover:pl-1 transition-all sub-header-option">
                Ebay Store Management
              </Link>
            </li>
            <li>
              <Link to="/service/digital-marketing" className="text-sm text-white hover:text-blue-400 hover:pl-1 transition-all sub-header-option">
                Digital Marketing Solutions
              </Link>
            </li>
            <li>
              <Link to="/service/ebay-ppc" className="text-sm text-white hover:text-blue-400 hover:pl-1 transition-all sub-header-option">
                Ebay PPC Management
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Achievements & About */}
        <div className="flex flex-col space-y-6">
          <h4 className="text-[12px] font-black uppercase tracking-[0.25em] text-white border-b border-white/5 pb-3 font-display">
            Our Achievements
          </h4>
          <ul className="flex flex-col space-y-3.5">
            <li>
              <Link to="/who-we-are" className="text-sm text-white hover:text-blue-400 hover:pl-1 transition-all sub-header-option">
                Who We Are
              </Link>
            </li>
            <li>
              <Link to="/blog" className="text-sm text-white hover:text-blue-400 hover:pl-1 transition-all sub-header-option">
                Our Digital Blog
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 4: Contact Information */}
        <div className="flex flex-col space-y-6">
          <h4 className="text-[12px] font-black uppercase tracking-[0.25em] text-white border-b border-white/5 pb-3 font-display">
            Contact Us
          </h4>
          <ul className="flex flex-col space-y-4">
            <li className="flex items-start gap-3 text-white">
              <Phone size={16} className="text-blue-500 shrink-0 mt-0.5" />
              <div className="flex flex-col">
                <span className="text-xs text-white/70 uppercase tracking-widest font-black leading-none mb-1">Call Us</span>
                <span className="text-sm font-semibold text-white">+923176860503</span>
              </div>
            </li>
            <li className="flex items-start gap-3 text-white">
              <Mail size={16} className="text-blue-500 shrink-0 mt-0.5" />
              <div className="flex flex-col">
                <span className="text-xs text-white/70 uppercase tracking-widest font-black leading-none mb-1">Email Us</span>
                <span className="text-sm font-semibold text-white">info.yusr@gmail.com</span>
              </div>
            </li>
            <li className="flex items-start gap-3 text-white">
              <MapPin size={16} className="text-blue-500 shrink-0 mt-0.5" />
              <div className="flex flex-col">
                <span className="text-xs text-white/70 uppercase tracking-widest font-black leading-none mb-1">Find Us</span>
                <span className="text-sm font-semibold text-white leading-relaxed max-w-xs font-light">MOH Chandawala Nai Eid Gah Road Jhang Sadar</span>
              </div>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Copyright & Legal Links */}
      <div className="max-w-7xl mx-auto pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs tracking-wider text-white uppercase font-bold">
        <span>
          Copyright © {new Date().getFullYear()} YUSR Inc. All Rights Reserved.
        </span>
        <div className="flex items-center space-x-6">
          <Link to="#" className="text-white hover:text-blue-400 transition-colors sub-header-option">Privacy Policy</Link>
          <span className="text-white/40">•</span>
          <Link to="#" className="text-white hover:text-blue-400 transition-colors sub-header-option">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
