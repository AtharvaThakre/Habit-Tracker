"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Moon, Sun, Download, Bell } from "lucide-react";
import { useTheme } from "next-themes";

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold font-heading text-text-primary">Settings</h1>
        <p className="text-sm text-text-muted mt-1">Customize your experience</p>
      </div>

      {/* Theme */}
      <Card hover={false}>
        <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-4">Appearance</h3>
        <div className="flex gap-3">
          <Button variant={theme === "dark" ? "primary" : "secondary"} onClick={() => setTheme("dark")}>
            <Moon size={16} /> Dark
          </Button>
          <Button variant={theme === "light" ? "primary" : "secondary"} onClick={() => setTheme("light")}>
            <Sun size={16} /> Light
          </Button>
          <Button variant={theme === "system" ? "primary" : "secondary"} onClick={() => setTheme("system")}>
            System
          </Button>
        </div>
      </Card>

      {/* Notifications */}
      <Card hover={false}>
        <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-4">Notifications</h3>
        <div className="space-y-3">
          <label className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Bell size={16} className="text-text-muted" />
              <span className="text-sm text-text-primary">Daily Reminders</span>
            </div>
            <input type="checkbox" className="w-4 h-4 accent-accent-violet" defaultChecked />
          </label>
          <label className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Bell size={16} className="text-text-muted" />
              <span className="text-sm text-text-primary">Streak Warnings</span>
            </div>
            <input type="checkbox" className="w-4 h-4 accent-accent-violet" defaultChecked />
          </label>
        </div>
      </Card>

      {/* Export */}
      <Card hover={false}>
        <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-4">Data</h3>
        <Button variant="secondary">
          <Download size={16} /> Export Data (JSON)
        </Button>
      </Card>
    </div>
  );
}
