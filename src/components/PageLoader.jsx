import React from 'react';

const PageLoader = () => (
  <div className="fixed inset-0 z-[2000] flex items-center justify-center bg-white/80 backdrop-blur-sm transition-all duration-500 animate-in fade-in">
    <div className="flex flex-col items-center gap-6">
      <div className="relative">
        <div className="w-16 h-16 border-4 border-primary/20 rounded-full"></div>
        <div className="absolute top-0 left-0 w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center">
            <span className="material-symbols-outlined text-primary text-2xl animate-pulse">language</span>
        </div>
      </div>
      <div className="flex flex-col items-center gap-1">
        <p className="text-slate-900 font-black text-sm uppercase tracking-[0.2em]">PT. EXPRESS</p>
        <p className="text-slate-400 font-bold text-[10px] uppercase tracking-widest">Optimizing Logistics...</p>
      </div>
    </div>
  </div>
);

export default PageLoader;
