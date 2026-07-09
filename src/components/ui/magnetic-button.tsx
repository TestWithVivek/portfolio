"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { type MouseEvent, type ReactNode, useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

type MagneticButtonProps = {
  children: ReactNode;
  href: string;
  variant?: "primary" | "secondary";
  size?: "sm" | "md";
  className?: string;
};

export function MagneticButton({
  children,
  href,
  variant = "primary",
  size = "md",
  className
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 150, damping: 22, mass: 0.28 });
  const springY = useSpring(y, { stiffness: 150, damping: 22, mass: 0.28 });

  const handleMove = (event: MouseEvent<HTMLAnchorElement>) => {
    if (prefersReducedMotion) {
      return;
    }

    const bounds = ref.current?.getBoundingClientRect();

    if (!bounds) {
      return;
    }

    x.set((event.clientX - bounds.left - bounds.width / 2) * 0.05);
    y.set((event.clientY - bounds.top - bounds.height / 2) * 0.05);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div style={{ x: springX, y: springY }} className="inline-flex">
      <Link
        ref={ref}
        href={href}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className={cn(
          "group inline-flex items-center justify-center gap-2 rounded-xl border font-semibold tracking-normal transition focus:outline-none focus-visible:ring-2 focus-visible:ring-accent",
          size === "sm" ? "min-h-10 px-4 text-sm" : "min-h-12 px-5 text-sm sm:px-6",
          variant === "primary"
            ? "border-transparent bg-[#22D3EE] text-[#0A1420] shadow-soft hover:-translate-y-0.5 hover:bg-[#67E8F9]"
            : "border-[rgba(34,211,238,0.4)] bg-transparent text-accent shadow-none hover:-translate-y-0.5 hover:border-[rgba(103,232,249,0.7)] hover:bg-[rgba(34,211,238,0.08)]",
          className
        )}
      >
        <span>{children}</span>
        <ArrowUpRight
          size={16}
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </Link>
    </motion.div>
  );
}
