"use client";

import { useEffect, useMemo, useState } from "react";
import { AuctionChart } from "@/components/AuctionChart";
import { AuctionTable } from "@/components/AuctionTable";
import { MetricCard } from "@/components/MetricCard";
import { Header } from "@/components/Header";
import { IntelligencePanel } from "@/components/IntelligencePanel";
import { fetchAuction, type SimulationParams } from "@/lib/api";
import type { AuctionResponse } from "@/lib/types";
import { Settings2 } from "lucide-react";

const initialParams: SimulationParams = {
  bidMultiplier: 1,
  qualityWeight: 1,
  budgetPressure: 1
};

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0
});

export default function Home() {
  const [params, setParams] = useState<SimulationParams>(initialParams);
  const [sector, setSector] = useState("All");
  const [data, setData] = useState<AuctionResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [isPanelOpen, setIsPanelOpen] = useState(false);

  useEffect(() => {
    let active = true;
    fetchAuction(params)
      .then((payload) => {
        if (active) setData(payload);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [params]);

  const filteredRows = useMemo(() => {
    if (!data) return [];
    if (sector === "All") return data.rows;
    return data.rows.filter((row) => row.sector === sector);
  }, [data, sector]);

  const sectors = useMemo(() => {
    if (!data) return ["All"];
    return ["All", ...Array.from(new Set(data.rows.map((row) => row.sector)))];
  }, [data]);

  const visibleData = useMemo(() => {
    if (!data) return null;
    return { ...data, rows: filteredRows };
  }, [data, filteredRows]);

  const downloadSample = () => {
    if (!data) return;
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "search-ads-auction-sample.json";
    anchor.click();
    URL.revokeObjectURL(url);
  };

  if (!data || !visibleData) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-rails-bg text-slate-300">
        <div className="flex flex-col items-center gap-4">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-rails-cyan border-t-transparent" />
          <p className="text-sm font-medium uppercase tracking-widest text-rails-cyan">Loading Intelligence...</p>
        </div>
      </main>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-rails-bg text-slate-100">
      <Header />

      <main className="relative flex-1 overflow-x-hidden p-6 lg:p-10">
        <div className="mx-auto max-w-[1600px] space-y-8">
          {/* Dashboard Header */}
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-rails-cyan/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-rails-cyan border border-rails-cyan/20">
                  Live Simulation
                </span>
                <span className="text-[10px] uppercase tracking-widest text-slate-500">
                  Source: {data.metrics.source === "simulation" ? "FastAPI Core" : "Mock Engine"}
                </span>
              </div>
              <h2 className="mt-4 text-4xl font-black tracking-tight text-white lg:text-5xl">
                Auction Stage
              </h2>
              <p className="mt-4 text-lg text-slate-400 leading-relaxed">
                A synthetic replay of how bids, quality scores, and platform rank logic price the rail
                between buyer intent and advertiser visibility.
              </p>
            </div>

            <button
              onClick={() => setIsPanelOpen(true)}
              className="flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-bold text-black transition hover:bg-rails-cyan"
            >
              <Settings2 size={18} />
              Open Intelligence Panel
            </button>
          </div>

          {/* Key Metrics */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <MetricCard
              label="Top rail access"
              value={data.metrics.top_advertiser}
              caption="Highest ad rank after bid and quality score are combined."
            />
            <MetricCard
              label="Avg CPC"
              value={`$${data.metrics.average_cpc.toFixed(2)}`}
              caption="The price of one click after the auction clears."
            />
            <MetricCard
              label="Total margin"
              value={money.format(data.metrics.total_margin)}
              caption="Estimated revenue after synthetic media spend."
            />
            <MetricCard
              label="Capture score"
              value={`${data.metrics.demand_capture_score.toFixed(1)}/100`}
              caption="A compact read on how strongly the leader controls demand access."
            />
          </div>

          {/* Visualizations */}
          <div className="grid gap-6 xl:grid-cols-[1fr_400px]">
            <div className="rounded-2xl border border-rails-border bg-rails-surface/30 p-8 backdrop-blur-sm">
              <div className="mb-8 flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white uppercase tracking-tight">CPC Outcomes and Margin Impact</h3>
                  <p className="text-sm text-slate-400 mt-1">Real-time auction clearance pricing</p>
                </div>
                {loading && (
                  <div className="flex items-center gap-2 text-rails-cyan">
                    <div className="h-2 w-2 animate-ping rounded-full bg-current" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Processing...</span>
                  </div>
                )}
              </div>
              <div 
                className="transition-transform hover:scale-[1.005]" 
              >
                <AuctionChart data={visibleData} onClick={() => setIsPanelOpen(true)} />
              </div>
            </div>

            <div className="rounded-2xl border border-rails-border bg-rails-surface/30 p-6 backdrop-blur-sm">
              <h3 className="text-sm font-bold uppercase tracking-widest text-rails-cyan mb-6">Rank Logic Insights</h3>
              <div className="space-y-4">
                {filteredRows.slice(0, 5).map((row) => (
                  <div 
                    key={row.advertiser} 
                    className="group cursor-pointer rounded-xl border border-rails-border bg-black/40 p-4 transition hover:border-rails-cyan/50 hover:bg-rails-cyan/5"
                    onClick={() => setIsPanelOpen(true)}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-bold text-white group-hover:text-rails-cyan transition-colors">#{row.position} {row.advertiser}</p>
                      <p className="text-[10px] font-bold text-rails-cyan bg-rails-cyan/10 px-2 py-0.5 rounded uppercase tracking-tighter">
                        {row.ad_rank.toFixed(2)} Rank
                      </p>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-500 line-clamp-2">{row.insight}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Data Table */}
          <div className="rounded-2xl border border-rails-border bg-rails-surface/30 p-8 backdrop-blur-sm">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold text-white uppercase tracking-tight">Full Auction Table</h3>
                <p className="text-sm text-slate-400 mt-1">Complete participant breakdown</p>
              </div>
              <div className="flex items-center gap-4">
                <select
                  value={sector}
                  onChange={(event) => setSector(event.target.value)}
                  className="rounded-lg border border-rails-border bg-rails-surface px-4 py-2 text-sm font-medium text-white shadow-glow outline-none focus:border-rails-cyan"
                >
                  {sectors.map((item) => (
                    <option key={item} value={item}>{item} Sector</option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <AuctionTable rows={filteredRows} onRowClick={() => setIsPanelOpen(true)} />
            </div>
          </div>
        </div>

        <IntelligencePanel
          isOpen={isPanelOpen}
          onClose={() => setIsPanelOpen(false)}
          data={data}
          params={params}
          onParamsChange={setParams}
          onDownload={downloadSample}
        />
      </main>
    </div>
  );
}
