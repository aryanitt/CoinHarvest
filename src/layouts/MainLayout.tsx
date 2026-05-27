import React from "react";
import { Outlet } from "react-router-dom";
import { Sidebar } from "@/components/common/Sidebar";
import { TopNav } from "@/components/common/TopNav";

export function MainLayout() {
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-neon-blue/10 via-background to-background pointer-events-none z-0" />
        <TopNav />
        <main className="flex-1 overflow-y-auto overflow-x-hidden p-6 md:p-8 relative z-10">
          <div className="max-w-7xl mx-auto space-y-8 pb-12">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
