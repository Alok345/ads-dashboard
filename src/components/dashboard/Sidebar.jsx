"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import {
  LayoutDashboard,
  Megaphone,
  BarChart3,
  Settings,
  CreditCard,
  Users,
  LogOut,
  TrendingUp
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function Sidebar({ activeTab, setActiveTab }) {
  const { logout } = useAuth();
  const router = useRouter();
  
  const handleLogout = async (e) => {
    e.preventDefault();
    try {
      await logout();
      router.push("/");
    } catch (error) {
      console.error("Failed to log out", error);
    }
  };

  const menuItems = [
    { icon: LayoutDashboard, label: "Dashboard" },
    { icon: Megaphone, label: "Campaigns" },
    { icon: BarChart3, label: "Analytics" },
    { icon: Users, label: "Audience" },
    { icon: CreditCard, label: "Billing" },
    { icon: Settings, label: "Settings" },
  ];

  return (
    <aside className="w-64 h-screen border-r border-border glass flex flex-col p-4 hidden md:flex sticky top-0">
      <Link href="/" className="flex items-center gap-3 mb-10 px-2 mt-2 group">
        <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-[0_0_15px_rgba(37,99,235,0.5)] group-hover:scale-105 transition-transform">
          <TrendingUp size={20} />
        </div>
        <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent group-hover:from-blue-300 group-hover:to-cyan-200 transition-all">
          AdMetrics
        </span>
      </Link>

      <nav className="flex-1 space-y-2">
        {menuItems.map((item, index) => (
          <button
            key={index}
            onClick={() => setActiveTab(item.label)}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 border-none cursor-pointer text-left",
              activeTab === item.label
                ? "bg-blue-600/10 text-blue-400"
                : "bg-transparent text-muted-foreground hover:bg-white/5 hover:text-white"
            )}
          >
            <item.icon size={18} className={activeTab === item.label ? "text-blue-500" : ""} />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="mt-auto">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:bg-white/5 hover:text-white transition-all duration-200 cursor-pointer border-none bg-transparent text-left"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </aside>
  );
}
