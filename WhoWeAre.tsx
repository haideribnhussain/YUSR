import { motion } from "motion/react";
import { Users, Shield, Zap, Target, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const WhoWeAre = () => {
  const pillars = [
    {
      icon: Target,
      title: "Results-First DNA",
      desc: "We don't focus on raw vanity impressions or vague metrics. We track and scale client profit margins with precision."
    },
    {
      icon: Users,
      title: "Marketplace Specialists",
      desc: "Our team spans dedicated Amazon PPC specialists, TikTok native creators, and retail supply chain experts."
    },
    {
      icon: Zap,
      title: "Aggressive Execution",
      desc: "The digital ecosystem moves in hours, not months. We launch, analyze and iterate scaling strategies daily."
    },
    {
      icon: Shield,
      title: "Enterprise Protection",
      desc: "Full brand health monitoring, active competitor defensive bidding, and listing protection systems."
    }
  ];

  return (
    <div className="min-h-screen bg-[#111111] text-white pt-24 pb-32 px-8 md:px-16 lg:px-24 font-space relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-blue-600/5 blur-[150px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-neutral-900/40 blur-[150px] rounded-full pointer-events-none"></div>

      <div className="max-w-6xl mx-auto mt-16">
        {/* Header Section */}
        <div className="mb-12">
          <span className="text-[10px] uppercase tracking-[0.4em] text-blue-500 font-bold block mb-4">Who We Are</span>
          <h1 className="font-display text-3xl md:text-5xl font-bold tracking-tight uppercase leading-[1.1] text-white max-w-4xl">
            We build the infrastructure for <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">8-figure brand growth</span>.
          </h1>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-20 border-t border-white/5 pt-16">
          <div className="lg:col-span-5">
            <h2 className="text-2xl font-bold uppercase tracking-tight text-blue-400 font-display">
              Uncompromising dedication to digital expansion.
            </h2>
          </div>
          <div className="lg:col-span-7 space-y-6 text-white/60 font-light text-lg leading-relaxed">
            <p>
              At <span className="text-white font-medium">YUSR</span>, we are an aggressive group of e-commerce scale experts, marketing scientists, and platform veterans. We started with a single realization: brands do not need another bloated consulting firm offering reports. They need raw, high-velocity execution.
            </p>
            <p>
              We integrate directly with your stock lists, supply chain pipelines, and ad accounts to scale across standard channels. From Amazon and TikTok Shop to full-funnel DTC, we operate as an extension of your growth wing.
            </p>
          </div>
        </div>

        {/* Pillars Grid */}
        <div className="mt-32 pt-16 border-t border-white/5">
          <div className="mb-12">
            <h3 className="text-[10px] uppercase tracking-[0.4em] opacity-40 font-bold">Foundational Pillars</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {pillars.map((pillar, idx) => {
              const IconComp = pillar.icon;
              return (
                <div key={idx} className="bg-[#161616] border border-white/5 p-8 md:p-10 rounded-2xl hover:border-blue-500/40 transition-all group">
                  <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mb-6 group-hover:bg-blue-500 transition-colors">
                    <IconComp size={24} className="text-blue-500 group-hover:text-white transition-colors" />
                  </div>
                  <h4 className="text-xl font-bold uppercase tracking-tight font-display mb-3 text-white">
                    {pillar.title}
                  </h4>
                  <p className="text-base text-white/50 leading-relaxed font-light">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Direct CTA */}
        <div className="mt-32 p-8 md:p-16 rounded-3xl bg-gradient-to-tr from-[#161616] to-[#1c1c1c] border border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="space-y-3">
            <h3 className="text-2xl md:text-3xl font-bold uppercase tracking-tight font-display">
              Ready to scale aggressively?
            </h3>
            <p className="text-sm text-white/40 max-w-md">
              Let's map out a customized action plan to optimize your marketplace performance and double margins.
            </p>
          </div>
          <a href="mailto:info.yusr@gmail.com" className="inline-flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 px-8 rounded-xl text-xs uppercase tracking-widest transition-all shadow-lg shadow-blue-500/10 font-display">
            Contact YUSR team <ArrowRight size={14} />
          </a>
        </div>
      </div>
    </div>
  );
};

export default WhoWeAre;
