"use client";

import React from "react";
import { Search } from "lucide-react";
import { motion } from "framer-motion";
import { BrandLogo } from "../shared/BrandLogo";
import type { AppLanguage } from "@/lib/i18n";
import type { SpatialNavKey } from "./SpatialDock";

interface SpatialHeaderProps {
  lang: AppLanguage;
  activeKey?: SpatialNavKey;
  onSelectLanguage: (language: AppLanguage) => void;
  onOpenSearch?: () => void;
}

const copy = {
  gu: {
    subtitle: "ગુજરાતની યોજનાઓ અને વહીવટી નકશો",
    search: "યોજના, જિલ્લો અથવા ગામ શોધો",
    searchLabel: "યોજના, જિલ્લો, તાલુકો, ગામ અથવા શહેર શોધો",
    languages: { gu: "ગુજરાતી", en: "English", hi: "हिन्दी" },
    languageShort: { gu: "ગુ", en: "EN", hi: "हि" },
  },
  hi: {
    subtitle: "गुजरात की योजनाएँ और प्रशासनिक नक्शा",
    search: "योजना, जिला या गाँव खोजें",
    searchLabel: "योजना, जिला, तालुका, गाँव या शहर खोजें",
    languages: { gu: "ગુજરાતી", en: "English", hi: "हिन्दी" },
    languageShort: { gu: "ગુ", en: "EN", hi: "हि" },
  },
  en: {
    subtitle: "Gujarat schemes and administrative map",
    search: "Search schemes, districts, or villages",
    searchLabel: "Search schemes, districts, talukas, villages, or cities",
    languages: { gu: "ગુજરાતી", en: "English", hi: "हिन्दी" },
    languageShort: { gu: "ગુ", en: "EN", hi: "हि" },
  },
} as const;

const languageNames: Record<AppLanguage, string> = {
  gu: "Gujarati",
  en: "English",
  hi: "Hindi",
};

const workspaceTitles: Record<SpatialNavKey, Record<AppLanguage, string>> = {
  dashboard: { gu: "મુખ્ય ડેશબોર્ડ", hi: "मुख्य डैशबोर्ड", en: "Main Dashboard" },
  schemes: { gu: "બધી યોજનાઓ", hi: "सभी योजनाएँ", en: "All Schemes" },
  map: { gu: "ગુજરાત નકશો", hi: "गुजरात नक्शा", en: "Gujarat Map" },
  wizard: { gu: "પાત્રતા વિઝાર્ડ", hi: "पात्रता विज़ार्ड", en: "Eligibility Wizard" },
  saved: { gu: "માહિતી વિશ્લેષણ", hi: "डेटासेट विश्लेषण", en: "Dataset Analytics" },
  settings: { gu: "માહિતી શાસન", hi: "डेटा गवर्नेंस", en: "Data Governance" },
  villages: { gu: "ગામવાર વિશ્લેષણ", hi: "ग्रामवार विश्लेषण", en: "Village Intelligence" },
  financials: { gu: "DBT નાણાકીય પ્રવાહ", hi: "DBT वित्तीय प्रवाह", en: "DBT Financials" },
};

export function SpatialHeader({ lang, activeKey = "dashboard", onSelectLanguage, onOpenSearch }: SpatialHeaderProps) {
  const text = copy[lang];
  const title = lang === "gu" ? "યોજના દૃષ્ટિ" : lang === "hi" ? "योजना दृष्टि" : "Yojana Drishti";
  const currentWorkspaceTitle = workspaceTitles[activeKey]?.[lang] ?? title;

  return (
    <header className="spatial-top-vision-bar spatial-header-bar" aria-label={title}>
      <div className="spatial-brand-group">
        <span className="spatial-brand-mark" aria-hidden="true"><BrandLogo size={36} /></span>
        <span className="spatial-brand-copy">
          <strong className="spatial-brand-heading spatial-brand-mobile">{title}</strong>
          <strong className="spatial-brand-heading spatial-brand-desktop">{currentWorkspaceTitle}</strong>
          <span className="spatial-header-subtitle">{text.subtitle}</span>
        </span>
      </div>

      <div className="spatial-header-actions">
        <motion.button
          type="button"
          className="spatial-search-trigger spatial-header-search"
          disabled={!onOpenSearch}
          onClick={onOpenSearch}
          aria-label={text.searchLabel}
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.985 }}
          transition={{ duration: 0.15 }}
        >
          <Search size={17} aria-hidden="true" />
          <span className="spatial-search-placeholder">{text.search}</span>
          <kbd aria-hidden="true">Ctrl / ⌘ K</kbd>
        </motion.button>

        <div className="spatial-lang-pill spatial-header-languages" role="group" aria-label={lang === "gu" ? "ભાષા પસંદગી" : lang === "hi" ? "भाषा चयन" : "Language selection"}>
          {(["gu", "en", "hi"] as const).map((language) => {
            const accessibleLabel =
              language === "gu"
                ? "ગુજરાતી ભાષા"
                : language === "hi"
                  ? "हिन्दी भाषा"
                  : "English language";
            return (
              <button
                key={language}
                type="button"
                className={lang === language ? "active-lang" : "muted-lang"}
                onClick={() => onSelectLanguage(language)}
                aria-label={accessibleLabel}
                aria-pressed={lang === language}
                title={text.languages[language]}
              >
                <span className="spatial-lang-short" aria-hidden="true">{text.languageShort[language]}</span>
                <span className="spatial-lang-full" aria-hidden="true">{text.languages[language]}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
