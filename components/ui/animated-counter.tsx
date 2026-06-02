"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useMotionValue, useSpring, motion } from "framer-motion";
import { cn } from "@/lib/utils";

type AnimatedCounterProps = {
  value: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  label: string;
  dark?: boolean;
  className?: string;
};

export function AnimatedCounter({
  value,
  suffix = "",
  prefix = "",
  decimals = 0,
  label,
  dark = false,
  className,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { duration: 2000, bounce: 0 });
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    if (isInView) motionValue.set(value);
  }, [isInView, motionValue, value]);

  useEffect(() => {
    const unsub = spring.on("change", (v) => {
      setDisplay(
        decimals > 0 ? v.toFixed(decimals) : Math.floor(v).toLocaleString()
      );
    });
    return unsub;
  }, [spring, decimals]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
      className={cn("text-center", className)}
    >
      <p
        className={cn(
          "text-4xl font-bold tracking-tight sm:text-5xl",
          dark ? "text-white" : "text-brand-secondary"
        )}
      >
        {prefix}
        {display}
        {suffix}
      </p>
      <p
        className={cn(
          "mt-2 text-sm font-medium",
          dark ? "text-white/60" : "text-brand-muted"
        )}
      >
        {label}
      </p>
    </motion.div>
  );
}
