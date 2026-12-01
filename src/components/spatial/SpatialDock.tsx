"use client";

import React from "react";
import {
  LayoutDashboard,
  Compass,
  MapPin,
  Sparkles,
  BarChart3,
  Settings,
  Building2,
  Wallet,
} from "lucide-react";
import { motion } from "framer-motion";
import { BrandLogo } from "../shared/BrandLogo";
import type { AppLanguage } from "@/lib/i18n";

export type SpatialNavKey =
  | "dashboard"
  | "schemes"
  | "map"
  | "wizard"
  | "saved"
  | "settings"
  | "villages"
  | "financials";

interface SpatialDockProps {
  activeKey: SpatialNavKey;
  onSelect: (key: SpatialNavKey) => void;
  gu?: boolean;
  lang?: AppLanguage;
}

export function SpatialDock({ activeKey, onSelect, gu = true, lang }: SpatialDockProps) {
  const language = lang ?? (gu ? "gu" : "en");

  const navItems = [
    {
      key: "dashboard" as const,
      labelGu: "મુખ્ય ડેશબોર્ડ",
      labelEn: "Main Dashboard",
      labelHi: "मुख्य डैशबोर्ड",
      shortGu: "ડેશબોર્ડ",
      shortEn: "Dashboard",
      shortHi: "डैशबोर्ड",
      icon: LayoutDashboard,
    },
    {
      key: "schemes" as const,
      labelGu: "બધી યોજનાઓ",
      labelEn: "All Schemes",
      labelHi: "सभी योजनाएँ",
      shortGu: "યોજનાઓ",
      shortEn: "Schemes",
      shortHi: "योजनाएँ",
      icon: Compass,
    },
    {
      key: "map" as const,
      labelGu: "ગુજરાત નકશો",
      labelEn: "Gujarat Map",
      labelHi: "गुजरात नक्शा",
      shortGu: "નકશો",
      shortEn: "Map",
      shortHi: "नक्शा",
      icon: MapPin,
    },
    {
      key: "wizard" as const,
      labelGu: "પાત્રતા વિઝાર્ડ",
      labelEn: "Eligibility Wizard",
      labelHi: "पात्रता विज़ार्ड",
      shortGu: "વિઝાર્ડ",
      shortEn: "Wizard",
      shortHi: "विज़ार्ड",
      icon: Sparkles,
    },
    {
      key: "saved" as const,
      labelGu: "માહિતી વિશ્લેષણ",
      labelEn: "Dataset Analytics",
      labelHi: "डेटासेट विश्लेषण",
      shortGu: "વિશ્લેષણ",
      shortEn: "Analytics",
      shortHi: "विश्लेषण",
      icon: BarChart3,
    },
    {
      key: "settings" as const,
      labelGu: "માહિતી શાસન",
      labelEn: "Data Governance",
      labelHi: "डेटा गवर्नेंस",
      shortGu: "શાસન",
      shortEn: "Governance",
      shortHi: "शासन",
      icon: Settings,
    },
  ];

  const researchItems = [
    {
      key: "villages" as const,
      labelGu: "ગામવાર વિશ્લેષણ",
      labelEn: "Village Intelligence",
      labelHi: "ग्रामवार विश्लेषण",
      icon: Building2,
    },
    {
      key: "financials" as const,
      labelGu: "DBT નાણાકીય પ્રવાહ",
      labelEn: "DBT Financials",
      labelHi: "DBT वित्तीय प्रवाह",
      icon: Wallet,
    },
  ];

  const brandTitle = language === "gu" ? "યોજના દૃષ્ટિ" : language === "hi" ? "योजना दृष्टि" : "Yojana Drishti";
  const brandSub = language === "gu" ? "મહિલા કલ્યાણ વિશ્લેષણ" : language === "hi" ? "महिला कल्याण विश्लेषण" : "Welfare Analytics";

  return (
    <aside className="spatial-dock-anchor">
      <nav
        className="spatial-dock-capsule"
        aria-label={language === "gu" ? "મુખ્ય નેવિગેશન" : language === "hi" ? "मुख्य नेविगेशन" : "Main navigation"}
      >
        <div className="sidebar-brand-block">
          <span className="sidebar-brand-icon" aria-hidden="true">
            <BrandLogo size={36} />
          </span>
          <div className="sidebar-brand-text">
            <strong>{brandTitle}</strong>
            <span>{brandSub}</span>
          </div>
        </div>

        <span className="spatial-dock-heading" aria-hidden="true">
          {language === "gu" ? "મુખ્ય વિભાગો" : language === "hi" ? "मुख्य अनुभाग" : "Workspaces"}
        </span>

        <div className="sidebar-nav-group">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeKey === item.key;
            const fullTitle = language === "gu" ? item.labelGu : language === "hi" ? item.labelHi : item.labelEn;
            const shortTitle = language === "gu" ? item.shortGu : language === "hi" ? item.shortHi : item.shortEn;

            return (
              <motion.button
                key={item.key}
                type="button"
                onClick={() => onSelect(item.key)}
                title={fullTitle}
                aria-label={fullTitle}
                aria-current={isActive ? "page" : undefined}
                className={`spatial-dock-item ${isActive ? "active" : ""}`}
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
              >
                {isActive && (
                  <motion.span
                    layoutId="ydSidebarActiveIndicator"
                    className="yd-sidebar-active-bg"
                    transition={{ type: "spring", stiffness: 420, damping: 32, mass: 0.7 }}
                    aria-hidden="true"
                  />
                )}
                <span className="spatial-dock-icon-wrap" aria-hidden="true">
                  <Icon size={18} strokeWidth={1.8} />
                </span>
                <span className="spatial-dock-label" data-full={fullTitle} data-short={shortTitle}>
                  <span className="dock-label-full">{fullTitle}</span>
                  <span className="dock-label-short">{shortTitle}</span>
                </span>
              </motion.button>
            );
          })}
        </div>

        <span className="spatial-dock-heading sidebar-secondary-heading" aria-hidden="true">
          {language === "gu" ? "વિસ્તૃત સંશોધન" : language === "hi" ? "विस्तृत शोध" : "Deep Research"}
        </span>

        <div className="sidebar-nav-group sidebar-nav-group--secondary">
          {researchItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeKey === item.key;
            const fullTitle = language === "gu" ? item.labelGu : language === "hi" ? item.labelHi : item.labelEn;

            return (
              <motion.button
                key={item.key}
                type="button"
                onClick={() => onSelect(item.key)}
                title={fullTitle}
                aria-label={fullTitle}
                aria-current={isActive ? "page" : undefined}
                className={`spatial-dock-item spatial-dock-item--secondary ${isActive ? "active" : ""}`}
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
              >
                {isActive && (
                  <motion.span
                    layoutId="ydSidebarActiveIndicator"
                    className="yd-sidebar-active-bg"
                    transition={{ type: "spring", stiffness: 420, damping: 32, mass: 0.7 }}
                    aria-hidden="true"
                  />
                )}
                <span className="spatial-dock-icon-wrap" aria-hidden="true">
                  <Icon size={18} strokeWidth={1.8} />
                </span>
                <span className="spatial-dock-label">
                  <span className="dock-label-full">{fullTitle}</span>
                </span>
              </motion.button>
            );
          })}
        </div>

        <div className="sidebar-demo-footer" aria-hidden="true">
          <span className="sidebar-demo-badge">DEMO</span>
          <p>
            {language === "gu"
              ? "કૃત્રિમ નમૂના ડેટાસેટ · સત્તાવાર સરકારી આંકડા નથી"
              : language === "hi"
                ? "कृत्रिम नमूना डेटा · आधिकारिक सरकारी आँकड़े नहीं"
                : "Synthetic demo dataset · not official records"}
          </p>
        </div>
      </nav>
    </aside>
  );
}
