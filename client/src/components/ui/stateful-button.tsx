"use client";

import { cn } from "../../lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import React, { useState, useEffect } from "react";

interface StatefulButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  initialText: string;
  loadingText: string;
  successText: string;
  className?: string;
}

export const StatefulButton = ({
  initialText,
  loadingText,
  successText,
  className,
  ...props
}: StatefulButtonProps) => {
  const [state, setState] = useState<"idle" | "loading" | "success">("idle");

  const handleClick = async () => {
    setState("loading");
    // Simulate a process
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setState("success");
  };

  useEffect(() => {
    if (state === "success") {
      const timer = setTimeout(() => {
        setState("idle");
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [state]);

  return (
    <button
      className={cn(
        "relative w-48 h-12 overflow-hidden rounded-lg text-lg font-bold",
        "transition-all duration-300 ease-in-out",
        "bg-[var(--accent-color)] text-[var(--accent-color-foreground)]",
        "hover:bg-opacity-90",
        className
      )}
      onClick={handleClick}
      {...props}
    >
      <AnimatePresence mode="popLayout">
        {state === "idle" && (
          <motion.span
            key="idle"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            {initialText}
          </motion.span>
        )}
        {state === "loading" && (
          <motion.span
            key="loading"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            {loadingText}
          </motion.span>
        )}
        {state === "success" && (
          <motion.span
            key="success"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            {successText}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
};
