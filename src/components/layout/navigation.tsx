"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  CheckSquare,
  BarChart3,
  Calendar,
  TrendingUp,
  Settings,
  User,
  ChevronLeft,
  Menu,
  Flame,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useUIStore } from "@/stores/ui-store";
import { NAV_ITEMS } from "@/lib/constants";

const iconMap: Record<string, any> = {
  LayoutDashboard,
  CheckSquare,
  BarChart3,
  Calendar,
  TrendingUp,
  Settings,
  User,
};

export function Sidebar() {
  const pathname = usePathname();
  const { sidebarCollapsed, setSidebarCollapsed, sidebarOpen, toggleSidebar } =
    useUIStore();

  return (
    <>
      {/* Mobile overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
            onClick={toggleSidebar}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        className={cn(
          "fixed top-0 left-0 h-full z-50 flex flex-col",
          "bg-bg-secondary border-r border-border-default",
          "transition-all duration-300 ease-out",
          "lg:relative lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
          sidebarCollapsed ? "w-[72px]" : "w-64"
        )}
      >
        {/* Logo */}
        <div
          className={cn(
            "flex items-center h-16 px-4 border-b border-border-default",
            sidebarCollapsed ? "justify-center" : "justify-between"
          )}
        >
          {!sidebarCollapsed && (
            <Link href="/dashboard" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-accent-violet to-accent-purple flex items-center justify-center">
                <Flame size={18} className="text-white" />
              </div>
              <span className="font-heading font-bold text-lg gradient-text">
                HabitFlow
              </span>
            </Link>
          )}

          {sidebarCollapsed && (
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-accent-violet to-accent-purple flex items-center justify-center">
              <Flame size={18} className="text-white" />
            </div>
          )}

          {/* Collapse button - desktop only */}
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="hidden lg:flex p-1.5 rounded-lg hover:bg-bg-tertiary text-text-muted hover:text-text-primary transition-colors"
          >
            <ChevronLeft
              size={16}
              className={cn(
                "transition-transform duration-300",
                sidebarCollapsed && "rotate-180"
              )}
            />
          </button>

          {/* Close button - mobile */}
          <button
            onClick={toggleSidebar}
            className="lg:hidden p-1.5 rounded-lg hover:bg-bg-tertiary text-text-muted"
          >
            <X size={18} />
          </button>
        </div>

        {/* Nav Items */}
        <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = iconMap[item.icon];
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => sidebarOpen && toggleSidebar()}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200",
                  isActive
                    ? "bg-accent-violet/10 text-accent-violet"
                    : "text-text-secondary hover:text-text-primary hover:bg-bg-tertiary",
                  sidebarCollapsed && "justify-center px-0"
                )}
              >
                {Icon && (
                  <Icon
                    size={18}
                    className={cn(isActive && "text-accent-violet")}
                  />
                )}
                {!sidebarCollapsed && <span>{item.label}</span>}

                {isActive && !sidebarCollapsed && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute left-0 w-[3px] h-6 bg-accent-violet rounded-r-full"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>
      </motion.aside>
    </>
  );
}

export function Topbar() {
  const toggleSidebar = useUIStore((s) => s.toggleSidebar);

  const today = new Date();
  const formattedDate = today.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <header className="sticky top-0 z-30 h-16 flex items-center justify-between px-4 lg:px-8 border-b border-border-default glass-strong">
      <div className="flex items-center gap-4">
        <button
          onClick={toggleSidebar}
          className="lg:hidden p-2 rounded-xl hover:bg-bg-tertiary text-text-muted transition-colors"
        >
          <Menu size={20} />
        </button>
        <div>
          <h1 className="text-base font-semibold text-text-primary font-heading">
            Good {today.getHours() < 12 ? "morning" : today.getHours() < 18 ? "afternoon" : "evening"}!
          </h1>
          <p className="text-xs text-text-muted">{formattedDate}</p>
        </div>
      </div>
    </header>
  );
}

export function MobileNav() {
  const pathname = usePathname();
  const mobileItems = NAV_ITEMS.slice(0, 5);

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-30 lg:hidden glass-strong border-t border-border-default">
      <div className="flex items-center justify-around h-16 px-2">
        {mobileItems.map((item) => {
          const Icon = iconMap[item.icon];
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl transition-colors",
                isActive ? "text-accent-violet" : "text-text-muted"
              )}
            >
              {Icon && <Icon size={20} />}
              <span className="text-[10px] font-medium">{item.label.split(" ")[0]}</span>
              {isActive && (
                <motion.div
                  layoutId="mobileDot"
                  className="w-1 h-1 rounded-full bg-accent-violet"
                />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
