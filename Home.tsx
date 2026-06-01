const Home = () => {
  return (
    <main className="px-8 md:px-16 lg:px-24 py-24 md:py-48 relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Top Tagline */}
      <div className="mb-10 flex items-center gap-4 font-space">
        <span className="text-[10px] uppercase tracking-[0.4em] opacity-40 font-semibold">Ecommerce Management</span>
        <div className="h-[1px] w-12 bg-white/10"></div>
        <span className="text-[10px] uppercase tracking-[0.4em] text-blue-500 font-semibold">Scaling Brands Globally</span>
      </div>

      {/* Hero Content (Fully Static & Beautifully Fixed) */}
      <div className="leading-none relative max-w-6xl">
        <h1 className="font-display text-[clamp(36px,6vw,72px)] font-bold tracking-tight select-none leading-[1.05] text-white uppercase text-left">
          Dominate <span className="text-blue-500 font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">Ecommerce</span>.<br />
          Maximize Profits.<br />
          Scale Faster.
        </h1>
        
        <div className="flex flex-col md:flex-row items-start md:items-center gap-10 mt-12">
          <div className="w-32 h-[1px] bg-blue-500 hidden md:block"></div>
          <p className="max-w-xl text-lg md:text-2xl font-light leading-relaxed text-white/50 font-space">
            Wherever your brand is today, we meet you there and expand. <span className="text-white font-medium">Aggressively.</span> 
            <span className="block mt-6 italic font-extralight text-blue-400 opacity-60 text-base md:text-lg">Take a look around. We think you'll like the future we build.</span>
          </p>
        </div>
      </div>

      {/* Feature List (Subtle, Static & Highly Professional) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-24 max-w-4xl font-space">
        {[
          { label: "Shopify Store", value: "Shopify" },
          { label: "Growth Scale", value: "Digital Marketing" },
          { label: "eBay Store", value: "eBay" },
          { label: "eBay PPC", value: "eBay PPC" }
        ].map((item) => (
          <div 
            key={item.label}
            className="flex flex-col gap-1 border-l border-white/10 pl-4 hover:border-blue-500 transition-colors duration-300"
          >
            <span className="text-[10px] uppercase tracking-[0.2em] opacity-40 font-black">{item.label}</span>
            <span className="text-sm font-bold tracking-tight text-blue-400 font-display">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Analytics Section */}
      <section className="mt-48 py-24 border-t border-white/5 bg-neutral-900/10 flex flex-col lg:flex-row justify-between items-start lg:items-end gap-16 relative">
        <div className="flex flex-col gap-3">
          <div className="text-6xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-tr from-blue-400 to-blue-600 tracking-tighter font-display">
            +142%
          </div>
          <div className="text-[10px] uppercase tracking-[0.3em] opacity-40 font-black max-w-[200px] leading-relaxed font-space">
            Average Revenue Growth for Managed Partners
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-20 w-full lg:w-auto font-space">
          <div className="flex flex-col">
            <span className="text-[9px] uppercase opacity-40 mb-4 tracking-[0.25em] font-black">Core Focus</span>
            <span className="text-sm font-bold tracking-tight uppercase text-blue-400 font-display">High-Scale DTC Brands</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[9px] uppercase opacity-40 mb-4 tracking-[0.25em] font-black">Marketplace</span>
            <span className="text-sm font-bold tracking-tight uppercase text-blue-400 font-display">US / UK / EU Regions</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[9px] uppercase opacity-40 mb-4 tracking-[0.25em] font-black">Digital Hub</span>
            <a href="mailto:info.yusr@gmail.com" className="text-sm font-bold underline decoration-blue-500 underline-offset-8 hover:text-blue-500 transition-colors uppercase sub-header-option font-display">Get in Touch</a>
          </div>
        </div>
      </section>

      {/* Floating background element */}
      <div className="absolute top-1/2 right-12 -translate-y-1/2 opacity-[0.03] pointer-events-none hidden xl:block">
        <svg width="600" height="600" viewBox="0 0 100 100" className="animate-[spin_40s_linear_infinite]">
          <circle cx="50" cy="50" r="48" fill="none" stroke="white" strokeWidth="0.1" strokeDasharray="1 2" />
          <path d="M50 2 L50 98 M2 50 L98 50" stroke="white" strokeWidth="0.05" />
        </svg>
      </div>
    </main>
  );
};

export default Home;
