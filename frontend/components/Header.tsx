"use client";

import { useState } from "react";
import { Info, X } from "lucide-react";

export function Header() {
  const [showMetadata, setShowMetadata] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-rails-border bg-rails-bg/80 px-6 backdrop-blur-md">
        <div className="flex items-center gap-4">
          <div className="h-8 w-1 bg-rails-cyan shadow-[0_0_10px_#22d3ee]" />
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white">Search Ads Auction Simulator</h1>
            <div className="flex flex-col">
              <p className="text-[10px] uppercase tracking-[0.2em] text-rails-cyan">Distribution & Demand Intelligence</p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-medium">InfoCreon Internship</p>
            </div>
          </div>
        </div>

        <button
          onClick={() => setShowMetadata(true)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-rails-border bg-rails-surface text-slate-400 transition hover:border-rails-cyan hover:text-rails-cyan"
          aria-label="View Metadata"
        >
          <Info size={20} />
        </button>
      </header>

      {showMetadata && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-md rounded-xl border border-rails-border bg-rails-surface p-8 shadow-2xl">
            <button
              onClick={() => setShowMetadata(false)}
              className="absolute right-4 top-4 text-slate-400 hover:text-white"
            >
              <X size={20} />
            </button>
            
            <div className="mb-6 border-b border-rails-border pb-4">
              <h2 className="text-xl font-bold text-white">Developer Signature</h2>
              <p className="text-xs text-slate-400">Cinematic Rail Protocol Level 2</p>
            </div>

            <div className="space-y-6">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-rails-cyan">Architect</p>
                <p className="mt-1 text-lg font-medium text-white">Anirudh A Menon</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-rails-cyan">GitHub</p>
                  <p className="mt-1 text-sm font-medium text-white text-pretty">anriudh0</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-rails-cyan">Batch</p>
                  <p className="mt-1 text-sm font-medium text-white">Batch 4 Interns</p>
                </div>
              </div>

              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-rails-cyan">Contact</p>
                <p className="mt-1 text-sm font-medium text-white">anriudh@zohomail.in</p>
              </div>
              
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-rails-cyan">Stack</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-300">
                  Next.js, FastAPI, Tailwind CSS, Apache ECharts.
                </p>
              </div>
            </div>

            <button
              onClick={() => setShowMetadata(false)}
              className="mt-8 w-full rounded-lg bg-rails-cyan py-3 text-sm font-bold text-black transition hover:bg-cyan-300"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
