import React from "react";
import { Link } from "react-router-dom";
import { AdUnit } from "./ad-unit";
import { motion } from "motion/react";
import { ArrowLeft, CheckCircle2 } from "lucide-react";

interface SEOPageLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
  faqs?: { q: string; a: string }[];
}

export function SEOPageLayout({ children, title, subtitle, faqs }: SEOPageLayoutProps) {
  const internalLinks = [
    { to: "/ejari-online", label: "Ejari Online Dubai" },
    { to: "/ejari-registration-dubai", label: "Ejari Registration" },
    { to: "/ejari-renewal-dubai", label: "Ejari Renewal" },
    { to: "/ejari-cancellation-dubai", label: "Ejari Cancellation" },
    { to: "/ejari-fees-dubai", label: "Ejari Fees" },
    { to: "/ejari-documents-required", label: "Documents Checklist" },
    { to: "/unified-tenancy-contract-dubai", label: "Unified Contract Template" },
    { to: "/ejari-certificate-download", label: "Download Certificate" },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      <Link 
        to="/" 
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Contract Generator
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-4 mb-12"
      >
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">{title}</h1>
        {subtitle && <p className="text-xl text-slate-600 dark:text-slate-400">{subtitle}</p>}
      </motion.div>

      <AdUnit slot="1742417619" className="mb-12" />

      <div className="prose prose-slate dark:prose-invert max-w-none mb-16">
        {children}
      </div>

      {faqs && faqs.length > 0 && (
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-6 text-slate-900 dark:text-slate-100">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {faqs.map((faq, i) => (
              <div key={i} className="p-6 rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
                <h3 className="font-bold text-slate-900 dark:text-slate-100 mb-2 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                  {faq.q}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 pl-8">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <AdUnit slot="1742417619" className="mb-12" />

      <section className="border-t border-slate-200 dark:border-slate-800 pt-12">
        <h2 className="text-xl font-bold mb-6 text-slate-900 dark:text-slate-100">Quick Links</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {internalLinks.map((link) => (
            <Link 
              key={link.to} 
              to={link.to}
              className="px-4 py-3 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-blue-200 dark:hover:border-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/20 text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all text-sm font-medium"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
