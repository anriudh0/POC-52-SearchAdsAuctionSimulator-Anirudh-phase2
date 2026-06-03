"use client";

import { X, Lightbulb, Target, ShieldCheck, Download } from "lucide-react";
import type { AuctionResponse } from "@/lib/types";
import type { SimulationParams } from "@/lib/api";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  data: AuctionResponse;
  params: SimulationParams;
  onParamsChange: (params: SimulationParams) => void;
  onDownload: () => void;
};

export function IntelligencePanel({
  isOpen,
  onClose,
  data,
  params,
  onParamsChange,
  onDownload
}: Props) {
  return (
    <>
      {/* Backdrop - NO BLUR as requested */}
      <div
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={onClose}
      />

      {/* Panel */}
      <aside
        className={`fixed inset-y-0 right-0 z-50 w-full max-w-md border-l border-rails-border bg-rails-surface p-0 shadow-2xl transition-transform duration-500 ease-in-out sm:max-w-lg ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col">
          <header className="flex items-center justify-between border-b border-rails-border p-6">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-rails-indigo">
                {data.sidebar.rail_category}
              </p>
              <h2 className="mt-1 text-xl font-bold text-white">{data.sidebar.title}</h2>
            </div>
            <button
              onClick={onClose}
              className="rounded-full border border-rails-border p-2 text-slate-400 hover:bg-rails-bg hover:text-white"
            >
              <X size={20} />
            </button>
          </header>

          <div className="flex-1 overflow-y-auto p-6 space-y-8">
            {/* Insights Section */}
            <section className="space-y-4">
              <div className="flex items-center gap-2">
                <Lightbulb size={16} className="text-rails-cyan" />
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-rails-cyan">
                  Auction Insights
                </h3>
              </div>
              <div className="grid gap-3">
                {data.rows.slice(0, 3).map((row) => (
                  <div key={row.advertiser} className="rounded-lg border border-rails-border bg-black/20 p-4">
                    <p className="text-xs font-bold text-white mb-1">{row.advertiser}</p>
                    <p className="text-xs leading-relaxed text-slate-400">{row.insight}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Why This Matters Section */}
            <section className="space-y-4">
              <div className="flex items-center gap-2">
                <Target size={16} className="text-rails-indigo" />
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-rails-indigo">
                  Why This Matters
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-slate-300 bg-rails-bg/30 p-4 rounded-lg border border-rails-border/50">
                {data.sidebar.why_this_matters}
              </p>
            </section>

            {/* Who Controls This Rail Section */}
            <section className="space-y-4">
              <div className="flex items-center gap-2">
                <ShieldCheck size={16} className="text-slate-400" />
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">
                  Who Controls This Rail
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-slate-300">
                {data.sidebar.who_controls}
              </p>
            </section>

            {/* Levers Section */}
            <section className="space-y-4 border-t border-rails-border pt-8">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-rails-cyan">
                Simulation Levers
              </h3>
              <div className="space-y-6">
                <Slider
                  label="Bid Multiplier"
                  value={params.bidMultiplier}
                  min={0.2}
                  max={2.5}
                  step={0.1}
                  suffix="x"
                  onChange={(bidMultiplier) => onParamsChange({ ...params, bidMultiplier })}
                />
                <Slider
                  label="Quality Weight"
                  value={params.qualityWeight}
                  min={0.5}
                  max={1.8}
                  step={0.1}
                  suffix="x"
                  onChange={(qualityWeight) => onParamsChange({ ...params, qualityWeight })}
                />
                <Slider
                  label="Budget Pressure"
                  value={params.budgetPressure}
                  min={0.5}
                  max={2}
                  step={0.1}
                  suffix="x"
                  onChange={(budgetPressure) => onParamsChange({ ...params, budgetPressure })}
                />
              </div>
            </section>
          </div>

          <footer className="border-t border-rails-border p-6 bg-rails-bg/50">
            <button
              onClick={onDownload}
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-rails-cyan bg-rails-cyan/10 px-4 py-4 text-sm font-bold text-rails-cyan shadow-glow transition hover:bg-rails-cyan/20"
            >
              <Download size={18} />
              Download Sample Data
            </button>
          </footer>
        </div>
      </aside>
    </>
  );
}

function Slider({
  label,
  value,
  min,
  max,
  step,
  suffix,
  onChange
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  suffix: string;
  onChange: (value: number) => void;
}) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs font-medium">
        <span className="text-slate-300 uppercase tracking-wider">{label}</span>
        <span className="text-rails-cyan bg-rails-cyan/10 px-2 py-0.5 rounded border border-rails-cyan/20">
          {value.toFixed(1)}
          {suffix}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-rails-cyan"
      />
    </div>
  );
}
