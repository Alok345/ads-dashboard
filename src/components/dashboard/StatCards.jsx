"use client";

import { useEffect, useState } from "react";
import { Activity, ArrowDownRight, ArrowUpRight, DollarSign, MousePointerClick, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

// Map to restore icons since they can't be sent over JSON
const iconMap = {
  "Total Spend": DollarSign,
  "Total Clicks": MousePointerClick,
  "Avg. CTR": Activity,
  "Cost Per Result": TrendingUp,
};

export default function StatCards() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch('/api/metrics');
        const json = await res.json();
        // Re-inject icons based on title
        const statsWithIcons = json.stats.map(stat => ({
          ...stat,
          icon: iconMap[stat.title] || Activity
        }));
        setData(statsWithIcons);
      } catch (error) {
        console.error("Failed to fetch metrics", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-40 rounded-2xl glass border border-white/5 animate-pulse bg-white/5"></div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {data.map((stat, i) => (
        <div
          key={i}
          className="relative p-6 rounded-2xl glass border border-white/5 overflow-hidden group hover:border-white/10 transition-all duration-300"
        >
          {/* Subtle gradient background glow */}
          <div className={cn("absolute -inset-1 opacity-20 blur-xl group-hover:opacity-40 transition duration-500 bg-gradient-to-r", stat.color)}></div>
          
          <div className="relative flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">{stat.title}</p>
              <h3 className="text-3xl font-bold text-white tracking-tight">{stat.value}</h3>
            </div>
            
            <div className={cn("p-3 rounded-xl", stat.bg, stat.text, "shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]")}>
              {stat.icon && <stat.icon size={22} className="opacity-80" />}
            </div>
          </div>
          
          <div className="relative mt-6 flex items-center gap-2">
            <span
              className={cn(
                "flex items-center text-xs font-semibold px-2 py-1 rounded-full",
                stat.trend === "up" ? "text-emerald-400 bg-emerald-400/10" : "text-rose-400 bg-rose-400/10"
              )}
            >
              {stat.trend === "up" ? <ArrowUpRight size={14} className="mr-1" /> : <ArrowDownRight size={14} className="mr-1" />}
              {stat.change}
            </span>
            <span className="text-xs text-muted-foreground">vs last month</span>
          </div>
        </div>
      ))}
    </div>
  );
}
