"use client";

import React, { useId } from "react";
import { motion } from "framer-motion";

interface BrandLogoProps {
  size?: number;
  animated?: boolean;
  className?: string;
}

/**
 * Bespoke Yojana Drishti ("Vision + Reach") Emblem:
 * Architectural rounded badge + rotating orbital sightline ring + Drishti eye-lens + amber focal iris.
 */
export function BrandLogo({ size = 36, animated = true, className = "" }: BrandLogoProps) {
  const uid = useId().replace(/:/g, "");
  const gradId = `yd-bg-${uid}`;
  const lensId = `yd-lens-${uid}`;

  return (
    <motion.span
      className={`yd-brand-emblem ${className}`}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: size,
        height: size,
        flexShrink: 0,
      }}
      whileHover={animated ? { scale: 1.07, rotate: -2 } : undefined}
      whileTap={animated ? { scale: 0.95 } : undefined}
      transition={{ type: "spring", stiffness: 420, damping: 22 }}
      aria-hidden="true"
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ display: "block", overflow: "visible" }}
      >
        <defs>
          <linearGradient id={gradId} x1="4" y1="2" x2="36" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1E4B7A" />
            <stop offset="55%" stopColor="#16385C" />
            <stop offset="100%" stopColor="#0E2540" />
          </linearGradient>
          <linearGradient id={lensId} x1="8" y1="20" x2="32" y2="20" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E0F2FE" />
            <stop offset="50%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#CCFBF1" />
          </linearGradient>
        </defs>

        {/* Base architectural rounded badge */}
        <rect
          x="1"
          y="1"
          width="38"
          height="38"
          rx="11"
          fill={`url(#${gradId})`}
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1"
        />

        {/* Rotating outer cartographic sight ring */}
        <motion.circle
          cx="20"
          cy="20"
          r="14.5"
          stroke="rgba(148, 197, 240, 0.36)"
          strokeWidth="1.2"
          strokeDasharray="6 4"
          strokeLinecap="round"
          animate={animated ? { rotate: 360 } : undefined}
          transition={animated ? { duration: 22, repeat: Infinity, ease: "linear" } : undefined}
          style={{ transformOrigin: "20px 20px" }}
        />

        {/* Subtle 4-point compass ticks */}
        <path
          d="M20 4.5V7M20 33V35.5M4.5 20H7M33 20H35.5"
          stroke="rgba(245, 158, 11, 0.72)"
          strokeWidth="1.35"
          strokeLinecap="round"
        />

        {/* Stylized Drishti (Eye-Lens) + Geo Horizon arc */}
        <motion.path
          d="M8.5 20C11.8 14.5 15.8 12.2 20 12.2C24.2 12.2 28.2 14.5 31.5 20C28.2 25.5 24.2 27.8 20 27.8C15.8 27.8 11.8 25.5 8.5 20Z"
          stroke={`url(#${lensId})`}
          strokeWidth="1.85"
          strokeLinejoin="round"
          fill="rgba(255, 255, 255, 0.08)"
          initial={animated ? { pathLength: 0.85, opacity: 0.9 } : undefined}
          animate={animated ? { pathLength: 1, opacity: 1 } : undefined}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Teal iris ring */}
        <circle
          cx="20"
          cy="20"
          r="4.7"
          fill="#16385C"
          stroke="#2DD4BF"
          strokeWidth="1.5"
        />

        {/* Animated Amber Beacon Core */}
        <motion.circle
          cx="20"
          cy="20"
          r="2.3"
          fill="#F59E0B"
          animate={animated ? { scale: [1, 1.28, 1], opacity: [0.95, 1, 0.95] } : undefined}
          transition={animated ? { duration: 2.8, repeat: Infinity, ease: "easeInOut" } : undefined}
          style={{ transformOrigin: "20px 20px" }}
        />
      </svg>
    </motion.span>
  );
}
