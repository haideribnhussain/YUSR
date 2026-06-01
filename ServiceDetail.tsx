import { useParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft, CheckCircle2, TrendingUp, Target, Users } from "lucide-react";

const serviceData: Record<string, { title: string; desc: string; img: string; details: string[]; features: string[] }> = {
  "shopify": {
    title: "Shopify Store Management",
    desc: "Scale your storefront to high-performance conversions with custom storefront architectures and integrated marketing apps.",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200",
    details: [
      "Custom Shopify Theme development, headless commerce set up, and absolute loading speed optimization.",
      "Conversion Rate Optimization (CRO) with continuous A/B testing on checkout layouts, pricing tables, and dynamic product recommendations.",
      "Complete app ecosystem setup including high-efficiency subscription systems, custom customer reviews, and secure checkout tunnels."
    ],
    features: ["CRO & Funnel Optimization", "App Ecosystem Management", "Speed Optimization (90+ score)", "Automated Email & SMS Flow"]
  },
  "ebay": {
    title: "Ebay Store Management",
    desc: "Dominating eBay's global marketplace using dynamic listings templates, keyword optimization, and high Cassini ranking.",
    img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=1200",
    details: [
      "Surgical listing template customization, optimization of item specifications, and premium Store design.",
      "Custom item descriptions with rich keywords optimized perfectly for the eBay Cassini search algorithm requirements.",
      "Feedback automation pipelines, bulk uploads, and complete seller metrics protection."
    ],
    features: ["Cassini Search Calibration", "Custom Store Brand Interface", "Bulk Listings Upload Setup", "Metrics Protection Strategy"]
  },
  "digital-marketing": {
    title: "Digital Marketing Solutions",
    desc: "Harness viral social media channels and highly-optimized advertising arrays to hyper-scale creator marketing and paid traffic ROI.",
    img: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=1200",
    details: [
      "Creator-driven social marketing campaigns with automated sample tracking and affiliate outreach pipelines.",
      "Hyper-scale advertising structures on Facebook Ads, TikTok Shop, Meta, and Google Networks targeting active buyers.",
      "Continuous creative iteration, custom copywriting patterns, and aggressive ad spend ROAS monitoring."
    ],
    features: ["Viral TikTok Shop Affiliates", "Meta & TikTok Paid Scale", "Copywriting & CRO Iterations", "High-ROAS Ad Diagnostics"]
  },
  "ebay-ppc": {
    title: "Ebay PPC Management",
    desc: "Surgical precision in campaign structures, bid calibration, and eBay Promoted Listings strategy to maximize direct profit.",
    img: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=1200",
    details: [
      "Maximize real profit margins through custom eBay Ads campaign setups, advanced bidding strategies, and campaign structuring.",
      "Placement control management, keyword targeting, bid margin controls, and precise negative keyword matching.",
      "Targeted promotions and high-impact campaigns to place your listings directly in front of active high-intent buyers."
    ],
    features: ["Promoted Listings restructuring", "Bid Margin Adjustment Controls", "Placement ROI Auditing", "Organic Keyword Boosting"]
  }
};

const ServiceDetail = () => {
  const { id } = useParams();
  const data = id ? serviceData[id] : null;

  if (!data) return <div className="p-24 text-center">Service not found.</div>;

  return (
    <div className="min-h-screen bg-[#111111] text-white pt-32 px-8 md:px-16 lg:px-24 font-space">
      <Link to="/" className="inline-flex items-center gap-2 text-blue-500 hover:text-blue-400 font-bold uppercase text-xs tracking-widest mb-12 transition-colors sub-header-option font-display">
        <ArrowLeft size={16} /> Back Home
      </Link>

      <div className="max-w-4xl">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-5xl font-bold tracking-tight uppercase mb-6 font-display text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-white"
        >
          {data.title}
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xl md:text-2xl text-blue-400/80 font-light mb-12 font-space"
        >
          {data.desc}
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <h3 className="text-[10px] uppercase tracking-[0.4em] opacity-40 font-bold border-b border-white/10 pb-4">Overview</h3>
            {data.details.map((detail, i) => (
              <p key={i} className="text-lg text-white/70 leading-relaxed font-light">
                {detail}
              </p>
            ))}
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="bg-[#1c1c1c] p-8 md:p-12 rounded-3xl border border-white/5"
          >
            <h3 className="text-[10px] uppercase tracking-[0.4em] opacity-40 font-bold mb-8">Key Capabilities</h3>
            <div className="grid grid-cols-1 gap-6">
              {data.features.map((feature, i) => (
                <div key={i} className="flex items-center gap-4 group">
                  <div className="bg-blue-500/10 p-2 rounded-lg group-hover:bg-blue-500 transition-colors">
                    <CheckCircle2 size={20} className="text-blue-500 group-hover:text-white" />
                  </div>
                  <span className="text-lg font-bold tracking-tight font-display">{feature}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <section className="mt-32 py-24 border-t border-white/5 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="space-y-4">
                <TrendingUp size={40} className="text-blue-500 mx-auto" />
                <h4 className="text-xl font-bold uppercase tracking-tighter font-display">Profit First</h4>
                <p className="text-sm text-white/40">Surgical precision in ROI management.</p>
            </div>
            <div className="space-y-4">
                <Target size={40} className="text-blue-500 mx-auto" />
                <h4 className="text-xl font-bold uppercase tracking-tighter font-display">Growth Strategy</h4>
                <p className="text-sm text-white/40">Aggressive expansion methodologies.</p>
            </div>
            <div className="space-y-4">
                <Users size={40} className="text-blue-500 mx-auto" />
                <h4 className="text-xl font-bold uppercase tracking-tighter font-display">Expert Team</h4>
                <p className="text-sm text-white/40">Industry veterans scaling your brand.</p>
            </div>
        </section>
      </div>
    </div>
  );
};

export default ServiceDetail;
