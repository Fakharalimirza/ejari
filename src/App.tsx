/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { Button } from "./components/ui/button";
import { ContractWizard } from "./components/contract-wizard";
import { AdUnit } from "./components/ad-unit";
import { Toaster } from "./components/ui/sonner";
import { FileText, ShieldCheck, Zap, Download, Moon, Sun, Monitor, Menu, X, ArrowRight } from "lucide-react";
import { HowItWorks, PrivacyPolicy, TermsOfService, FAQ, Support } from "./components/info-pages";
import { motion, AnimatePresence } from "motion/react";
import { ThemeProvider, useTheme } from "next-themes";
import { SEO } from "./components/seo";
import { InterstitialAd } from "./components/interstitial-ad";
import { EjariOnlinePage, EjariRegistrationPage, UnifiedContractPage, EjariRenewalPage, EjariCancellationPage, EjariFeesPage, EjariDocumentsPage, EjariCertificateDownloadPage, EjariArabicGuidePage } from "./pages/seo-pages";

// Global ad trigger state
export const useAdTrigger = () => {
  const [showInterstitial, setShowInterstitial] = useState(false);
  const triggerAd = () => setShowInterstitial(true);
  return { showInterstitial, setShowInterstitial, triggerAd };
};

// Helper to scroll to top on navigation
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

const SplashScreen = ({ onComplete }: { onComplete: () => void }) => {
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("Initializing Engine");

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 800);
          return 100;
        }
        
        if (prev > 80) setStatus("Finalizing Assets");
        else if (prev > 60) setStatus("Optimizing Interface");
        else if (prev > 40) setStatus("Loading Templates");
        else if (prev > 20) setStatus("Connecting to Database");
        
        return prev + 1;
      });
    }, 25);
    return () => clearInterval(interval);
  }, [onComplete]);

  const letters = "DUBAI".split("");

  return (
    <motion.div 
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05, filter: "blur(20px)" }}
      transition={{ duration: 1, ease: [0.43, 0.13, 0.23, 0.96] }}
      className="fixed inset-0 z-[100] bg-slate-950 flex flex-col items-center justify-center text-white overflow-hidden"
    >
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      </div>
      <motion.div 
        animate={{ backgroundPosition: ["0 0", "0 100%"] }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 pointer-events-none z-50 opacity-[0.03] bg-[linear-gradient(to_bottom,transparent_50%,#000_50%)] bg-[size:100%_4px]" 
      />
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex flex-col items-center gap-10 relative z-10"
      >
        <div className="relative group">
          <motion.div
            animate={{ rotate: [0, 360], scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-8 bg-blue-500 rounded-full blur-3xl"
          />
          <div className="bg-gradient-to-br from-blue-500 to-blue-700 p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
            <FileText className="w-20 h-20 text-white relative z-10" />
          </div>
        </div>
        <div className="text-center space-y-3">
          <div className="flex justify-center items-baseline gap-1.5">
            {letters.map((char, i) => (
              <motion.span key={i} className="text-5xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-500">
                {char}
              </motion.span>
            ))}
            <span className="text-5xl font-extralight tracking-tighter ml-2 text-slate-300">TENANCY</span>
          </div>
        </div>
        <div className="w-72 space-y-3">
          <div className="h-1.5 w-full bg-slate-900/50 rounded-full overflow-hidden border border-white/5">
            <motion.div initial={{ width: 0 }} animate={{ width: `${progress}%` }} className="h-full bg-blue-500" />
          </div>
          <div className="flex justify-between items-center text-[10px] font-mono text-slate-500 font-bold uppercase tracking-widest">
            <span>{status}</span>
            <span>{progress}%</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const ThemeToggle = () => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  const themes = [{ name: "light", icon: Sun }, { name: "dark", icon: Moon }, { name: "system", icon: Monitor }];
  return (
    <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-full border border-slate-200 dark:border-slate-700 font-medium">
      {themes.map((t) => (
        <button
          key={t.name}
          onClick={() => setTheme(t.name)}
          className={`p-1.5 rounded-full transition-all ${theme === t.name ? "bg-white dark:bg-slate-600 text-blue-600 dark:text-blue-400 shadow-sm" : "text-slate-500"}`}
        >
          <t.icon className="w-4 h-4" />
        </button>
      ))}
    </div>
  );
};

function AppLayout({ children, isWizardOpen, setIsWizardOpen, showInterstitial, setShowInterstitial }: any) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navLinks = [
    { to: "/how-it-works", label: "How It Works" },
    { to: "/faq", label: "FAQ" },
    { to: "/support", label: "Support" },
    { to: "/ejari-online", label: "Ejari Online" },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans selection:bg-blue-100 dark:selection:bg-blue-900">
      <Toaster position="top-center" />
      <ScrollToTop />
      
      <header className="border-b border-slate-100 dark:border-slate-800 sticky top-0 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-blue-600 p-1.5 rounded-lg shadow-lg">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-lg md:text-xl tracking-tight">Dubai Tenancy <span className="text-blue-600 dark:text-blue-400">Contract</span></span>
          </Link>
          
          <div className="flex items-center gap-8">
            <div className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-500 dark:text-slate-400">
              {navLinks.map((link) => (
                <Link 
                  key={link.to} 
                  to={link.to} 
                  className={`hover:text-blue-600 transition-colors relative py-1 ${location.pathname === link.to ? 'text-blue-600' : ''}`}
                >
                  {link.label}
                  {location.pathname === link.to && <motion.div layoutId="navTab" className="absolute -bottom-1 left-0 right-0 h-0.5 bg-blue-600 rounded-full" />}
                </Link>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <div className="hidden lg:block"><ThemeToggle /></div>
              <button 
                onClick={() => setIsMobileMenuOpen(true)}
                className="lg:hidden p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-[70] lg:hidden">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsMobileMenuOpen(false)} className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm" />
            <motion.div initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} className="absolute right-0 top-0 bottom-0 w-80 bg-white dark:bg-slate-950 border-l border-slate-100 p-6 flex flex-col h-full">
              <div className="flex items-center justify-between mb-8">
                <span className="font-bold text-lg">Menu</span>
                <button onClick={() => setIsMobileMenuOpen(false)}><X className="w-6 h-6" /></button>
              </div>
              <div className="flex-1 space-y-2">
                {[...navLinks, { to: "/privacy", label: "Privacy" }, { to: "/terms", label: "Terms" }].map((link) => (
                  <Link key={link.to} to={link.to} onClick={() => setIsMobileMenuOpen(false)} className="block w-full text-left px-4 py-3 rounded-xl hover:bg-slate-50 transition-all font-medium">{link.label}</Link>
                ))}
              </div>
              <div className="pt-6 border-t space-y-4">
                <div className="flex items-center justify-between text-sm">Theme <ThemeToggle /></div>
                <Button className="w-full bg-blue-600 hover:bg-blue-700" onClick={() => { setIsWizardOpen(true); setIsMobileMenuOpen(false); setShowInterstitial(true); }}>New contract</Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <main className="min-h-[calc(100vh-16rem)]">
        <AnimatePresence mode="wait">
          <motion.div key={location.pathname} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="border-t border-slate-100 dark:border-slate-800 py-12 bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-8">
          <AdUnit slot="1742417619" className="mb-8" />
          <p className="text-xs text-slate-400 dark:text-slate-500 leading-relaxed max-w-3xl mx-auto">
            DISCLAIMER: This tool helps generate a tenancy contract PDF based on user-entered information. 
            Users remain responsible for reviewing all details before use. This is not legal advice.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-slate-400">
            <span>© 2026 Dubai Tenancy Contract</span>
            <span className="hidden sm:inline">•</span>
            <Link to="/faq" className="hover:text-blue-600 transition-colors">FAQ</Link>
            <span className="hidden sm:inline">•</span>
            <Link to="/privacy" className="hover:text-blue-600 transition-colors">Privacy Policy</Link>
            <span className="hidden sm:inline">•</span>
            <Link to="/terms" className="hover:text-blue-600 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </footer>

      <ContractWizard 
        isOpen={isWizardOpen} 
        onClose={() => setIsWizardOpen(false)} 
        onAction={() => setShowInterstitial(true)}
      />
      
      {/* Sticky Anchor Ad */}
      <div className="fixed bottom-0 left-0 right-0 z-[60] bg-white/90 dark:bg-slate-950/90 border-t border-slate-200 dark:border-slate-800 backdrop-blur-sm shadow-2xl flex justify-center py-1">
        <AdUnit slot="1742417619" className="my-0 w-full max-w-lg" responsive={false} style={{ height: '90px' }} format="horizontal" />
      </div>

      <InterstitialAd isOpen={showInterstitial} onClose={() => setShowInterstitial(false)} />
    </div>
  );
}

function HomePageContent({ openWizard }: { openWizard: () => void }) {
  return (
    <>
      <SEO title="Official Generator | Ejari-Ready Tenancy Contract" description="Prepare your Dubai tenancy contract PDF instantly for free. Official Unified format, compliant with DLD & Ejari registration standards. 100% private." canonical="/" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-20 md:pt-12 md:pb-32 relative text-center">
        <AdUnit slot="1742417619" className="mb-8" />
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl -z-10 animate-pulse" />
        <div className="space-y-8 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 text-sm font-medium mb-4 border border-blue-100 dark:border-blue-800">
            <ShieldCheck className="w-4 h-4" /> Privacy-First & No Data Storage
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight">
            Dubai Tenancy <br /> <span className="text-blue-600 dark:text-blue-400">Contract Generator</span>
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Generate your official Dubai tenancy contract in minutes. Download an Ejari-ready PDF instantly. 
            Professional, DLD-compliant, and 100% private.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button size="lg" className="h-14 px-8 text-lg bg-blue-600 hover:bg-blue-700 transition-all hover:scale-105" onClick={openWizard}>New contract</Button>
            <p className="text-sm text-slate-400 font-medium">No login. No storage. Instant download.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-20">
            {[
              { icon: Zap, title: "Instant Ejari PDF", desc: "Complete the 6-step wizard and get your Ejari-ready PDF in seconds. No waiting." },
              { icon: ShieldCheck, title: "Privacy-First", desc: "Your data never leaves your browser. We don't use databases, ensuring 100% privacy." },
              { icon: Download, title: "DLD Compliant", desc: "Official Unified Tenancy Contract mapping for professional and legal results." }
            ].map((feature, i) => (
              <div key={i} className="p-6 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30 space-y-3 text-left">
                <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center text-blue-600 dark:text-blue-400"><feature.icon className="w-5 h-5" /></div>
                <h3 className="font-bold text-lg">{feature.title}</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
          <AdUnit slot="1742417619" className="mt-20" format="horizontal" />
        </div>
      </div>
    </>
  );
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [showInterstitial, setShowInterstitial] = useState(false);

  return (
    <HelmetProvider>
      <BrowserRouter>
        {/* @ts-ignore - ThemeProvider children type mismatch in some versions */}
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <AnimatePresence>
            {isLoading && <SplashScreen onComplete={() => setIsLoading(false)} />}
          </AnimatePresence>
          <AppLayout isWizardOpen={isWizardOpen} setIsWizardOpen={setIsWizardOpen} setShowInterstitial={setShowInterstitial} showInterstitial={showInterstitial}>
            <Routes>
              <Route path="/" element={<HomePageContent openWizard={() => { setIsWizardOpen(true); setShowInterstitial(true); }} />} />
              <Route path="/how-it-works" element={<div className="container py-20"><HowItWorks onBack={() => {}} onNavigate={() => {}} /></div>} />
              <Route path="/faq" element={<div className="container py-20"><FAQ onBack={() => {}} onNavigate={() => {}} /></div>} />
              <Route path="/support" element={<div className="container py-20"><Support onBack={() => {}} onNavigate={() => {}} /></div>} />
              <Route path="/privacy" element={<div className="container py-20"><PrivacyPolicy onBack={() => {}} onNavigate={() => {}} /></div>} />
              <Route path="/terms" element={<div className="container py-20"><TermsOfService onBack={() => {}} onNavigate={() => {}} /></div>} />
              <Route path="/ejari-online" element={<EjariOnlinePage />} />
              <Route path="/ejari-registration-dubai" element={<EjariRegistrationPage />} />
              <Route path="/ejari-renewal-dubai" element={<EjariRenewalPage />} />
              <Route path="/ejari-cancellation-dubai" element={<EjariCancellationPage />} />
              <Route path="/ejari-fees-dubai" element={<EjariFeesPage />} />
              <Route path="/ejari-documents-required" element={<EjariDocumentsPage />} />
              <Route path="/ejari-certificate-download" element={<EjariCertificateDownloadPage />} />
              <Route path="/ejari-dubai-arabic" element={<EjariArabicGuidePage />} />
              <Route path="/unified-tenancy-contract-dubai" element={<UnifiedContractPage />} />
            </Routes>
          </AppLayout>
        </ThemeProvider>
      </BrowserRouter>
    </HelmetProvider>
  );
}
