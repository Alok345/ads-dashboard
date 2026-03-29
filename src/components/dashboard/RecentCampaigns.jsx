"use client";

import { useEffect, useState } from "react";
import { Facebook, Instagram, Search } from "lucide-react";
import { cn } from "@/lib/utils";

export default function RecentCampaigns() {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCampaigns() {
      try {
        const res = await fetch('/api/campaigns');
        const json = await res.json();
        setCampaigns(json);
      } catch (error) {
        console.error("Failed to fetch campaigns", error);
      } finally {
        setLoading(false);
      }
    }
    fetchCampaigns();
  }, []);

  return (
    <div className="glass rounded-2xl p-6 border border-white/5 relative min-h-[300px]">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div>
          <h3 className="text-xl font-bold text-white tracking-wide">
            Recent Campaigns
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            Monitor your ongoing and past campaigns performance.
          </p>
        </div>
        
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-[0_0_15px_rgba(37,99,235,0.4)]">
          Create Campaign
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-muted-foreground">
              <th className="pb-4 font-semibold px-4">Campaign Info</th>
              <th className="pb-4 font-semibold px-4 hidden sm:table-cell">Platform</th>
              <th className="pb-4 font-semibold px-4">Status</th>
              <th className="pb-4 font-semibold px-4">Spend / Budget</th>
              <th className="pb-4 font-semibold px-4 hidden md:table-cell">CPR</th>
              <th className="pb-4 font-semibold px-4 text-right">ROAS</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              [...Array(4)].map((_, i) => (
                <tr key={i} className="border-b border-white/5 animate-pulse">
                  <td className="py-4 px-4"><div className="h-8 bg-white/5 rounded w-3/4"></div></td>
                  <td className="py-4 px-4 hidden sm:table-cell"><div className="h-4 bg-white/5 rounded w-16"></div></td>
                  <td className="py-4 px-4"><div className="h-6 bg-white/5 rounded-full w-16"></div></td>
                  <td className="py-4 px-4"><div className="h-8 bg-white/5 rounded w-24"></div></td>
                  <td className="py-4 px-4 hidden md:table-cell"><div className="h-4 bg-white/5 rounded w-10"></div></td>
                  <td className="py-4 px-4"><div className="h-6 bg-white/5 rounded w-12 ml-auto"></div></td>
                </tr>
              ))
            ) : (
              campaigns.map((camp, index) => (
                <tr
                  key={index}
                  className="border-b border-white/5 last:border-0 hover:bg-white/[0.02] transition-colors"
                >
                  <td className="py-4 px-4">
                    <p className="font-medium text-white text-sm">{camp.name}</p>
                    <p className="text-xs text-muted-foreground mt-1">{camp.id}</p>
                  </td>
                  <td className="py-4 px-4 hidden sm:table-cell">
                    <span className="text-sm text-foreground">{camp.platform}</span>
                  </td>
                  <td className="py-4 px-4">
                    <span
                      className={cn(
                        "px-2.5 py-1 text-xs font-medium rounded-full",
                        camp.status === "Active"
                          ? "bg-emerald-500/10 text-emerald-400"
                          : camp.status === "Paused"
                          ? "bg-amber-500/10 text-amber-400"
                          : "bg-blue-500/10 text-blue-400"
                      )}
                    >
                      {camp.status}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <p className="text-sm font-medium text-white">{camp.spend}</p>
                    <p className="text-xs text-muted-foreground mt-1">of {camp.budget}</p>
                  </td>
                  <td className="py-4 px-4 hidden md:table-cell text-sm text-foreground">
                    {camp.cpr}
                  </td>
                  <td className="py-4 px-4 text-right">
                    <span className="text-sm font-bold text-white bg-white/10 px-2 py-1 rounded-md">
                      {camp.roas}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
