"use client";

import type { OfficialDocument } from "@/data/documents";
import type { AudienceProfile, Language, ViewMode } from "@/data/i18n";
import type { LegalSectionId } from "@/data/legal";
import { useEffect, useState } from "react";
import { AccessibilityBar, type FontScale } from "./AccessibilityBar";
import { AudienceFilter } from "./AudienceFilter";
import { DocumentHubModal } from "./DocumentHubModal";
import { Footer } from "./Footer";
import { GlobalSearchModal } from "./GlobalSearchModal";
import { GlossaryModal } from "./GlossaryModal";
import { HeroBento } from "./HeroBento";
import { IntegrationLab } from "./IntegrationLab";
import { LegalModal } from "./LegalModal";
import { NavbarDual } from "./NavbarDual";
import { Plan7TExplorer } from "./Plan7TExplorer";
import { RenaceDashboard } from "./RenaceDashboard";
import { TimelineScrubber } from "./TimelineScrubber";

export function AtlasPortal() {
  const [lang, setLang] = useState<Language>("es");
  const [activeView, setActiveView] = useState<ViewMode>("dual");
  const [selectedAudience, setSelectedAudience] = useState<AudienceProfile>("all");
  const [docsOpen, setDocsOpen] = useState(false);
  const [initialDocId, setInitialDocId] = useState<OfficialDocument["id"] | undefined>(undefined);
  const [searchOpen, setSearchOpen] = useState(false);
  const [legalOpen, setLegalOpen] = useState(false);
  const [legalTab, setLegalTab] = useState<LegalSectionId>("terms");
  const [glossaryOpen, setGlossaryOpen] = useState(false);
  const [glossaryInitialQuery, setGlossaryInitialQuery] = useState("");

  const [isDark, setIsDark] = useState(false);
  const [fontScale, setFontScale] = useState<FontScale>("md");
  const [highContrast, setHighContrast] = useState(false);

  // Sync accessibility state from DOM/localStorage after mount without hydration mismatch
  useEffect(() => {
    const root = document.documentElement;
    setIsDark(root.classList.contains("dark"));
    if (root.classList.contains("font-scale-sm")) setFontScale("sm");
    else if (root.classList.contains("font-scale-lg")) setFontScale("lg");
    else setFontScale("md");
    setHighContrast(root.classList.contains("high-contrast"));
  }, []);

  // Global Ctrl+K / Cmd+K shortcut for unified search
  useEffect(() => {
    const handleGlobalKeys = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleGlobalKeys);
    return () => window.removeEventListener("keydown", handleGlobalKeys);
  }, []);

  const handleToggleDark = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("vp_theme", next ? "dark" : "light");
    } catch {
      // ignore storage restrictions
    }
  };

  const handleChangeFontScale = (scale: FontScale) => {
    setFontScale(scale);
    const root = document.documentElement;
    root.classList.remove("font-scale-sm", "font-scale-md", "font-scale-lg");
    root.classList.add(`font-scale-${scale}`);
    try {
      localStorage.setItem("vp_font_scale", scale);
    } catch {
      // ignore storage restrictions
    }
  };

  const handleToggleHighContrast = () => {
    const next = !highContrast;
    setHighContrast(next);
    document.documentElement.classList.toggle("high-contrast", next);
    try {
      localStorage.setItem("vp_high_contrast", next ? "true" : "false");
    } catch {
      // ignore storage restrictions
    }
  };

  const handleToggleLang = () => {
    const next: Language = lang === "es" ? "en" : "es";
    setLang(next);
    document.documentElement.lang = next;
  };

  const handleChangeView = (view: ViewMode) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOpenDocs = (docId?: OfficialDocument["id"]) => {
    setInitialDocId(docId);
    setDocsOpen(true);
  };

  const handleOpenLegal = (tab: LegalSectionId) => {
    setLegalTab(tab);
    setLegalOpen(true);
  };

  const handleOpenGlossary = (initialTerm = "") => {
    setGlossaryInitialQuery(initialTerm);
    setGlossaryOpen(true);
  };

  return (
    <div className="bento-grid-bg min-h-screen flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-slateInk focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-white"
      >
        {lang === "es" ? "Saltar al contenido principal" : "Skip to main content"}
      </a>

      <AccessibilityBar
        lang={lang}
        isDark={isDark}
        onToggleDark={handleToggleDark}
        fontScale={fontScale}
        onChangeFontScale={handleChangeFontScale}
        highContrast={highContrast}
        onToggleHighContrast={handleToggleHighContrast}
      />

      <NavbarDual
        lang={lang}
        onToggleLang={handleToggleLang}
        activeView={activeView}
        onChangeView={handleChangeView}
        onOpenDocs={() => handleOpenDocs()}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenGlossary={() => handleOpenGlossary()}
      />

      <main id="main-content" className="mx-auto w-full max-w-7xl flex-1 space-y-8 px-3 py-6 sm:px-6 sm:py-8">
        {activeView === "dual" ? (
          <>
            <HeroBento
              lang={lang}
              onSelectView={handleChangeView}
              onOpenDoc={handleOpenDocs}
              onOpenGlossary={() => handleOpenGlossary()}
            />
            <AudienceFilter
              lang={lang}
              selectedAudience={selectedAudience}
              onChangeAudience={setSelectedAudience}
            />
            <TimelineScrubber lang={lang} />
            <IntegrationLab lang={lang} selectedAudience={selectedAudience} />
          </>
        ) : null}

        {activeView === "plan7t" ? (
          <>
            <AudienceFilter
              lang={lang}
              selectedAudience={selectedAudience}
              onChangeAudience={setSelectedAudience}
            />
            <Plan7TExplorer
              lang={lang}
              selectedAudience={selectedAudience}
              onOpenDocs={() => handleOpenDocs("plan-7t")}
            />
          </>
        ) : null}

        {activeView === "renace" ? (
          <>
            <AudienceFilter
              lang={lang}
              selectedAudience={selectedAudience}
              onChangeAudience={setSelectedAudience}
            />
            <RenaceDashboard
              lang={lang}
              selectedAudience={selectedAudience}
              onOpenDocs={() => handleOpenDocs("venezuela-renace")}
            />
          </>
        ) : null}

        {activeView === "integration" ? (
          <>
            <AudienceFilter
              lang={lang}
              selectedAudience={selectedAudience}
              onChangeAudience={setSelectedAudience}
            />
            <TimelineScrubber lang={lang} />
            <IntegrationLab lang={lang} selectedAudience={selectedAudience} />
          </>
        ) : null}
      </main>

      <Footer
        lang={lang}
        onOpenDocs={() => handleOpenDocs()}
        onOpenLegal={handleOpenLegal}
        onOpenGlossary={() => handleOpenGlossary()}
      />

      <DocumentHubModal
        isOpen={docsOpen}
        initialDocId={initialDocId}
        lang={lang}
        onClose={() => setDocsOpen(false)}
      />

      <GlobalSearchModal
        isOpen={searchOpen}
        lang={lang}
        onClose={() => setSearchOpen(false)}
        onSelectView={handleChangeView}
        onOpenGlossary={(term) => handleOpenGlossary(term ?? "")}
      />

      <LegalModal
        isOpen={legalOpen}
        initialTab={legalTab}
        lang={lang}
        onClose={() => setLegalOpen(false)}
        onOpenDocs={() => handleOpenDocs()}
      />

      <GlossaryModal
        isOpen={glossaryOpen}
        initialSearch={glossaryInitialQuery}
        lang={lang}
        onClose={() => setGlossaryOpen(false)}
      />
    </div>
  );
}
