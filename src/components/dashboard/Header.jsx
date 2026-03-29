"use client";
import { Bell, Search, Calendar } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function Header() {
  const { user } = useAuth();
  const userInitial = user?.email ? user.email.charAt(0).toUpperCase() : "U";

  return (
    <header className="h-20 border-b border-border/50 glass px-8 flex items-center justify-between sticky top-0 z-50">
      <div className="flex items-center gap-4 bg-white/5 px-4 py-2.5 rounded-full border border-white/10 w-full max-w-sm transition-all focus-within:border-blue-500/50 shadow-[0_0_15px_rgba(255,255,255,0.02)]">
        <Search className="text-muted-foreground" size={18} />
        <input
          type="text"
          placeholder="Search campaigns..."
          className="bg-transparent border-none outline-none text-sm text-foreground w-full placeholder:text-muted-foreground"
        />
      </div>

      <div className="flex items-center gap-6">
        <div className="hidden md:flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full text-sm text-muted-foreground shadow-[0_0_15px_rgba(255,255,255,0.02)] cursor-pointer hover:bg-white/10 transition-colors duration-200">
          <Calendar size={16} />
          <span>Last 30 Days</span>
        </div>
        
        <button className="relative text-muted-foreground hover:text-white transition-colors duration-200 p-2 rounded-full hover:bg-white/5">
          <Bell size={20} />
          <span className="absolute top-1 right-2 w-2 h-2 bg-red-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.8)]"></span>
        </button>

        <div className="flex items-center gap-3 pl-4 border-l border-border/50">
          <div className="text-right hidden md:block">
            <p className="text-sm font-semibold text-white">{user?.email || "User"}</p>
            <p className="text-xs text-muted-foreground">Admin</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-cyan-400 to-blue-600 p-[2px] shadow-[0_0_15px_rgba(37,99,235,0.4)]">
            <div className="w-full h-full rounded-full bg-black/80 flex items-center justify-center text-sm font-bold text-white overflow-hidden uppercase">
              {userInitial}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

