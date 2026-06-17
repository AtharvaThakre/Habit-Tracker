"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface HabitCheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  color?: string;
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
}

const sizes = {
  sm: { box: "w-5 h-5", icon: 12 },
  md: { box: "w-6 h-6", icon: 14 },
  lg: { box: "w-8 h-8", icon: 18 },
};

export function HabitCheckbox({
  checked,
  onChange,
  color = "#7C3AED",
  size = "md",
  disabled = false,
}: HabitCheckboxProps) {
  return (
    <motion.button
      whileTap={{ scale: 0.85 }}
      whileHover={{ scale: 1.1 }}
      onClick={() => !disabled && onChange(!checked)}
      disabled={disabled}
      className={cn(
        "relative rounded-lg flex items-center justify-center cursor-pointer transition-all duration-300",
        sizes[size].box,
        disabled && "opacity-50 cursor-not-allowed"
      )}
      style={{
        backgroundColor: checked ? color : "transparent",
        border: `2px solid ${checked ? color : "rgba(136, 136, 160, 0.3)"}`,
        boxShadow: checked
          ? `0 0 12px ${color}40, 0 0 24px ${color}20`
          : "none",
      }}
    >
      <AnimatePresence mode="wait">
        {checked && (
          <motion.div
            initial={{ scale: 0, rotate: -45 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 45 }}
            transition={{
              type: "spring",
              stiffness: 500,
              damping: 15,
              mass: 0.5,
            }}
          >
            <Check
              size={sizes[size].icon}
              className="text-white"
              strokeWidth={3}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Ripple effect on check */}
      <AnimatePresence>
        {checked && (
          <motion.div
            initial={{ scale: 0.5, opacity: 0.5 }}
            animate={{ scale: 2.5, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="absolute inset-0 rounded-lg"
            style={{ backgroundColor: color }}
          />
        )}
      </AnimatePresence>
    </motion.button>
  );
}
