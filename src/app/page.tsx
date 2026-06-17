"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Flame, ArrowRight, CheckCircle, BarChart3, Zap, Shield, Sparkles, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: CheckCircle,
    title: "Satisfying Tracking",
    description: "Every checkbox click triggers smooth animations and instant visual feedback that makes building habits feel rewarding.",
  },
  {
    icon: BarChart3,
    title: "Beautiful Analytics",
    description: "Stunning charts, heatmaps, and progress visualizations that update in real-time as you complete habits.",
  },
  {
    icon: Zap,
    title: "XP & Levels",
    description: "Earn experience points and level up as you build consistency. Gamification meets productivity.",
  },
  {
    icon: TrendingUp,
    title: "Streak Tracking",
    description: "Watch your streak grow with fire animations. Break milestones and celebrate your consistency.",
  },
  {
    icon: Shield,
    title: "Secure & Private",
    description: "Your data is encrypted and secure. Sign in with Google, GitHub, or email credentials.",
  },
  {
    icon: Sparkles,
    title: "Confetti Celebrations",
    description: "Complete all daily habits and watch confetti rain down. Because you deserve to celebrate.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-bg-primary relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-accent-violet/8 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent-purple/5 rounded-full blur-[120px]" />
        <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-accent-cyan/5 rounded-full blur-[100px]" />
      </div>

      {/* Grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Navigation */}
      <nav className="relative z-10 flex items-center justify-between max-w-6xl mx-auto px-6 py-6">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent-violet to-accent-purple flex items-center justify-center">
            <Flame size={20} className="text-white" />
          </div>
          <span className="font-heading font-bold text-xl gradient-text">
            HabitFlow
          </span>
        </Link>
        <div className="flex items-center gap-3">
          <Link href="/login">
            <Button variant="ghost" size="sm">
              Sign In
            </Button>
          </Link>
          <Link href="/register">
            <Button size="sm">
              Get Started
              <ArrowRight size={14} />
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative z-10 max-w-4xl mx-auto px-6 pt-20 pb-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-8 text-sm"
          >
            <Sparkles size={14} className="text-accent-violet" />
            <span className="text-text-secondary">
              Build habits that stick — beautifully
            </span>
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-heading font-extrabold leading-tight mb-6">
            <span className="text-text-primary">Track. Build.</span>
            <br />
            <span className="gradient-text">Grow.</span>
          </h1>

          <p className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto mb-10 leading-relaxed">
            A premium habit tracking experience that makes consistency feel
            satisfying. Real-time analytics, streak tracking, and dopamine-driven
            rewards — all in a stunning interface.
          </p>

          <div className="flex items-center justify-center gap-4">
            <Link href="/dashboard">
              <Button size="lg" className="text-base px-8 py-3.5">
                Preview Dashboard
                <ArrowRight size={18} />
              </Button>
            </Link>
            <Link href="/register">
              <Button variant="secondary" size="lg" className="text-base px-8 py-3.5">
                Get Started
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Dashboard Preview */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 relative"
        >
          <div className="relative rounded-2xl overflow-hidden border border-border-default glass p-1">
            <div className="rounded-xl overflow-hidden bg-bg-secondary p-6">
              {/* Mock Dashboard */}
              <div className="grid grid-cols-4 gap-3 mb-4">
                {[
                  { label: "Streak", value: "12 days", color: "from-orange-500/20 to-red-500/20" },
                  { label: "Today", value: "85%", color: "from-violet-500/20 to-purple-500/20" },
                  { label: "Weekly", value: "72%", color: "from-emerald-500/20 to-green-500/20" },
                  { label: "XP", value: "1,240", color: "from-cyan-500/20 to-blue-500/20" },
                ].map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 + i * 0.1 }}
                    className={`rounded-xl p-3 bg-gradient-to-br ${stat.color}`}
                  >
                    <p className="text-[10px] text-text-muted uppercase">{stat.label}</p>
                    <p className="text-lg font-bold text-text-primary">{stat.value}</p>
                  </motion.div>
                ))}
              </div>

              {/* Mock chart bars */}
              <div className="flex items-end gap-2 h-24 mb-4">
                {[65, 80, 45, 90, 70, 85, 60].map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ delay: 0.8 + i * 0.05, duration: 0.5 }}
                    className="flex-1 rounded-t-md bg-gradient-to-t from-accent-violet/60 to-accent-purple/40"
                  />
                ))}
              </div>

              {/* Mock habits */}
              {["🏃 Morning Run", "📚 Read 30min", "🧘 Meditate"].map((habit, i) => (
                <motion.div
                  key={habit}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.2 + i * 0.1 }}
                  className="flex items-center gap-3 py-2 border-b border-border-default last:border-0"
                >
                  <div className="w-5 h-5 rounded-md bg-accent-violet flex items-center justify-center">
                    <CheckCircle size={12} className="text-white" />
                  </div>
                  <span className="text-sm text-text-secondary">{habit}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Glow effect under preview */}
          <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-3/4 h-40 bg-accent-violet/20 rounded-full blur-[80px]" />
        </motion.div>
      </section>

      {/* Features */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-text-primary mb-4">
            Everything you need to{" "}
            <span className="gradient-text">build consistency</span>
          </h2>
          <p className="text-text-secondary max-w-xl mx-auto">
            Designed to make habit tracking feel rewarding, not like a chore.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              className="group p-6 rounded-2xl bg-bg-secondary border border-border-default card-hover"
            >
              <div className="w-10 h-10 rounded-xl bg-accent-violet/10 flex items-center justify-center mb-4 group-hover:glow-violet transition-all duration-300">
                <feature.icon size={20} className="text-accent-violet" />
              </div>
              <h3 className="text-lg font-semibold text-text-primary mb-2 font-heading">
                {feature.title}
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* CTA */}
      <section className="relative z-10 max-w-4xl mx-auto px-6 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl p-12 glass border border-border-default relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-accent-violet/10 to-accent-cyan/5" />
          <div className="relative">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-text-primary mb-4">
              Ready to build better habits?
            </h2>
            <p className="text-text-secondary mb-8 max-w-lg mx-auto">
              Join thousands of people who track their habits with HabitFlow.
              Start your journey today.
            </p>
            <Link href="/register">
              <Button size="lg" className="text-base px-10 py-4">
                Get Started — It&apos;s Free
                <ArrowRight size={18} />
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border-default py-8">
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Flame size={16} className="text-accent-violet" />
            <span className="text-sm text-text-muted">HabitFlow</span>
          </div>
          <p className="text-xs text-text-muted">
            © {new Date().getFullYear()} HabitFlow. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
