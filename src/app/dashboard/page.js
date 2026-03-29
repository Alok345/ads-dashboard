"use client";
import { useState } from "react";
import Sidebar from "@/components/dashboard/Sidebar";
import Header from "@/components/dashboard/Header";
import StatCards from "@/components/dashboard/StatCards";
import Charts from "@/components/dashboard/Charts";
import RecentCampaigns from "@/components/dashboard/RecentCampaigns";
import { CreditCard, Settings, Users } from "lucide-react";

export default function Home() {
  const [activeTab, setActiveTab] = useState("Dashboard");

  const renderContent = () => {
    switch (activeTab) {
      case "Dashboard":
        return (
          <>
            <StatCards />
            <Charts />
            <RecentCampaigns />
          </>
        );
      case "Campaigns":
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">All Campaigns Manager</h2>
            </div>
            <RecentCampaigns />
            {/* We could potentially show multiple tables or more details here */}
          </div>
        );
      case "Analytics":
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">Advanced Analytics</h2>
            <Charts />
          </div>
        );
      case "Audience":
        return (
          <div className="h-96 glass rounded-2xl border border-white/5 flex flex-col items-center justify-center text-center">
            <Users size={48} className="mb-4 text-blue-500 opacity-50" />
            <h2 className="text-2xl font-bold text-white mb-2">Audience Segmentation</h2>
            <p className="text-muted-foreground max-w-sm">This module integrates with Facebook Pixel and Google Tag Manager. Coming soon!</p>
          </div>
        );
      case "Billing":
        return (
          <div className="h-96 glass rounded-2xl border border-white/5 flex flex-col items-center justify-center text-center">
            <CreditCard size={48} className="mb-4 text-emerald-500 opacity-50" />
            <h2 className="text-2xl font-bold text-white mb-2">Billing & Subscriptions</h2>
            <p className="text-muted-foreground max-w-sm">Manage your SaaS plan, payment methods, and invoices here.</p>
          </div>
        );
      case "Settings":
        return (
          <div className="h-96 glass rounded-2xl border border-white/5 flex flex-col items-center justify-center text-center">
            <Settings size={48} className="mb-4 text-zinc-500 opacity-50" />
            <h2 className="text-2xl font-bold text-white mb-2">Account Settings</h2>
            <p className="text-muted-foreground max-w-sm">Configure your API Keys, profile details, and preferences.</p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 flex flex-col relative w-full">
        {/* Glow effect on background */}
        <div className="absolute top-0 left-[20%] w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none -z-10 animate-pulse mix-blend-screen transition-opacity duration-1000"></div>
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[100px] pointer-events-none -z-10 mix-blend-screen"></div>

        <Header />

        <div className="flex-1 overflow-y-auto overflow-x-hidden p-6 md:p-8 custom-scrollbar scroll-smooth">
          <div className="max-w-7xl mx-auto space-y-2">
            
            <div className="mb-8">
              <h1 className="text-3xl font-extrabold text-white tracking-tight sm:text-4xl bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">
                {activeTab === "Dashboard" ? "Campaign Overview" : activeTab}
              </h1>
              <p className="mt-2 text-sm text-muted-foreground">
                Live metrics from Meta Marketing, Google Ads, and WhatsApp APIs.
              </p>
            </div>

            {renderContent()}
            
          </div>
        </div>
      </main>
    </div>
  );
}
