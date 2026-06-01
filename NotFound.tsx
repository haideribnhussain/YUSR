import React from "react";
import { Link } from "react-router-dom";
import { MoveLeft, HelpCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#111111] text-white flex flex-col items-center justify-center px-6 text-center relative overflow-hidden font-sans">
      {/* Background radial effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-blue-600/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="relative z-10 max-w-xl">
        <span className="text-xs uppercase tracking-[0.4em] text-blue-500 font-extrabold mb-4 block animate-pulse">
          ERROR 404
        </span>

        <h1 className="font-display text-7xl md:text-8xl font-bold tracking-tighter text-white uppercase leading-none mb-6">
          LOST PATH
        </h1>

        <p className="text-white/50 text-sm sm:text-base font-light max-w-md mx-auto leading-relaxed mb-10">
          The scaling corridor or operational guide you requested doesn't exist. Let's return you to the main interface dashboard.
        </p>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <Link
            to="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-blue-600 hover:bg-blue-750 text-white text-xs font-bold uppercase tracking-widest font-display rounded-xl transition-all hover:scale-[1.01] shadow-lg shadow-blue-500/10"
          >
            <MoveLeft size={14} /> Back to Dashboard
          </Link>
          <Link
            to="/book-call"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 border border-white/15 hover:border-white/30 text-white text-xs font-bold uppercase tracking-widest font-display rounded-xl transition-colors"
          >
            Schedule Support
          </Link>
        </div>
      </div>
    </div>
  );
}
