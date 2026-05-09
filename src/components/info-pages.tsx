import React from "react";
import { Button } from "./ui/button";
import { ArrowLeft, HelpCircle, Shield, FileText, Mail, Info, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";
import { AdUnit } from "./ad-unit";

interface InfoPageProps {
  onBack: () => void;
  onNavigate?: (page: "home" | "how-it-works" | "privacy" | "support" | "faq" | "terms") => void;
}

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 }
};

export const HowItWorks = ({ onBack }: InfoPageProps) => (
  <motion.div 
    variants={pageVariants}
    initial="initial"
    animate="animate"
    className="max-w-4xl mx-auto px-4 py-12 space-y-12"
  >
    <Button variant="ghost" onClick={onBack} className="mb-8">
      <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
    </Button>
    
    <div className="text-center space-y-4">
      <h1 className="text-4xl font-extrabold text-slate-900 dark:text-slate-100">How It Works</h1>
      <p className="text-lg text-slate-600 dark:text-slate-400">Generate your Unified Dubai Tenancy Contract for Ejari registration in 4 simple steps.</p>
    </div>

    <AdUnit slot="1742417619" />

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {[
        { step: 1, title: "Enter Details", desc: "Fill in the landlord, tenant, and property information using our intuitive wizard. We guide you through every DLD-required field." },
        { step: 2, title: "Add Custom Terms", desc: "Include specific additional terms for your agreement, such as maintenance responsibilities, pet policies, or DEWA arrangements." },
        { step: 3, title: "Preview & Generate", desc: "Review your information. Our system maps your data directly onto the official Dubai Tenancy Contract template used by RERA." },
        { step: 4, title: "Instant Download", desc: "Download your ready-to-print PDF instantly. No registration required, and your data stays private in your browser for maximum security." }
      ].map((item) => (
        <div key={item.step} className="p-6 rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm space-y-4">
          <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold text-xl">{item.step}</div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">{item.title}</h3>
          <p className="text-slate-600 dark:text-slate-400">{item.desc}</p>
        </div>
      ))}
    </div>
  </motion.div>
);

export const PrivacyPolicy = ({ onBack }: InfoPageProps) => (
  <motion.div 
    variants={pageVariants}
    initial="initial"
    animate="animate"
    className="max-w-4xl mx-auto px-4 py-12 space-y-8"
  >
    <Button variant="ghost" onClick={onBack} className="mb-8">
      <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
    </Button>
    
    <div className="space-y-4">
      <h1 className="text-4xl font-extrabold text-slate-900 dark:text-slate-100">Privacy Policy</h1>
      <p className="text-slate-500 dark:text-slate-400">Last updated: March 29, 2026</p>
    </div>

    <div className="prose prose-slate dark:prose-invert max-w-none space-y-6 text-slate-700 dark:text-slate-300">
      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">1. Our Privacy Commitment</h2>
        <p>Your privacy is our top priority. Unlike other online tools, we do not store your personal information on our servers. All data you enter into the Dubai Tenancy Contract Wizard remains strictly within your browser's local memory during the session.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">2. Data Collection</h2>
        <p>We do not collect, store, or share any personal data entered into the contract forms. The information is used solely to generate the PDF document in real-time. Once you close your browser tab or refresh the page, the data is cleared.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">3. Cookies</h2>
        <p>We use minimal cookies or local storage only for essential site functionality (such as remembering your progress in the wizard during a single session). We do not use tracking cookies for advertising or profiling.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">4. Third-Party Services</h2>
        <p>We may use Google AdSense to display advertisements. Google may use cookies to serve ads based on a user's prior visits to your website or other websites. You can opt out of personalized advertising by visiting Google Ads Settings.</p>
      </section>
    </div>
    <AdUnit slot="1742417619" />
  </motion.div>
);

export const TermsOfService = ({ onBack }: InfoPageProps) => (
  <motion.div 
    variants={pageVariants}
    initial="initial"
    animate="animate"
    className="max-w-4xl mx-auto px-4 py-12 space-y-8"
  >
    <Button variant="ghost" onClick={onBack} className="mb-8">
      <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
    </Button>
    
    <div className="space-y-4">
      <h1 className="text-4xl font-extrabold text-slate-900 dark:text-slate-100">Terms of Service</h1>
      <p className="text-slate-500 dark:text-slate-400">Last updated: March 29, 2026</p>
    </div>

    <div className="prose prose-slate dark:prose-invert max-w-none space-y-6 text-slate-700 dark:text-slate-300">
      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">1. Acceptance of Terms</h2>
        <p>By using the Dubai Tenancy Contract Wizard, you agree to comply with and be bound by these Terms of Service. If you do not agree, please do not use the service.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">2. Use of the Service</h2>
        <p>This tool is provided for informational and convenience purposes only. It is designed to help users format a standard tenancy contract. It does not constitute legal advice.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">3. User Responsibility</h2>
        <p>Users are solely responsible for the accuracy of the information entered. You must ensure that the generated contract complies with all local laws and regulations in Dubai, UAE. We recommend having any legal document reviewed by a qualified professional.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">4. Limitation of Liability</h2>
        <p>We are not liable for any errors, omissions, or legal disputes arising from the use of contracts generated by this tool. The service is provided "as is" without any warranties.</p>
      </section>
    </div>
  </motion.div>
);

export const FAQ = ({ onBack }: InfoPageProps) => (
  <motion.div 
    variants={pageVariants}
    initial="initial"
    animate="animate"
    className="max-w-4xl mx-auto px-4 py-12 space-y-8"
  >
    <Button variant="ghost" onClick={onBack} className="mb-8">
      <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
    </Button>
    
    <div className="text-center space-y-4 mb-12">
      <h1 className="text-4xl font-extrabold text-slate-900 dark:text-slate-100">Frequently Asked Questions</h1>
      <p className="text-lg text-slate-600 dark:text-slate-400">Everything you need to know about our contract wizard.</p>
    </div>

    <AdUnit slot="1742417619" />

    <div className="space-y-6">
      {[
        { q: "Is this contract legally binding?", a: "Yes, once signed by both parties and registered with Ejari, this contract is legally binding in Dubai. Our template follows the Unified Tenancy Contract format required by the Dubai Land Department (DLD)." },
        { q: "Do I need to register this with Ejari?", a: "Yes. In Dubai, all tenancy contracts must be registered through the Ejari system to be legally recognized for utility connections (DEWA), visa purposes, and legal protection." },
        { q: "What is Ejari?", a: "Ejari is the online registration system initiated by RERA to regulate and facilitate rental contracts in Dubai. It ensures transparency and protects the rights of both landlords and tenants." },
        { q: "Is my data safe?", a: "Absolutely. We do not store any of your data on our servers. All information is processed locally in your browser and is deleted as soon as you close the page, ensuring 100% privacy." },
        { q: "Can I add my own clauses?", a: "Yes, Step 5 of our wizard allows you to add custom \"Additional Terms\" which will be included on the second page of your generated PDF, as per DLD standards." }
      ].map((item, i) => (
        <div key={i} className="p-6 rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm space-y-2">
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">{item.q}</h3>
          <p className="text-slate-600 dark:text-slate-400">{item.a}</p>
        </div>
      ))}
    </div>
  </motion.div>
);

export const Support = ({ onBack, onNavigate }: InfoPageProps) => (
  <motion.div 
    variants={pageVariants}
    initial="initial"
    animate="animate"
    className="max-w-4xl mx-auto px-4 py-12 space-y-8"
  >
    <Button variant="ghost" onClick={onBack} className="mb-8">
      <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
    </Button>
    
    <div className="text-center space-y-4 mb-12">
      <h1 className="text-4xl font-extrabold text-slate-900 dark:text-slate-100">Support</h1>
      <p className="text-lg text-slate-600 dark:text-slate-400">We're here to help you with any issues.</p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <motion.div 
        whileHover={{ y: -5 }}
        className="p-8 rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm text-center space-y-4"
      >
        <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center text-blue-600 dark:text-blue-400 mx-auto">
          <Mail className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">Email Support</h3>
        <p className="text-slate-600 dark:text-slate-400">Have a technical issue or a suggestion? Send us an email and we'll get back to you.</p>
        <p className="font-medium text-blue-600 dark:text-blue-400">support@dubaitenancy.com</p>
      </motion.div>
      
      <motion.div 
        whileHover={{ y: -5 }}
        className="p-8 rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm text-center space-y-4"
      >
        <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center text-blue-600 dark:text-blue-400 mx-auto">
          <HelpCircle className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">Help Center</h3>
        <p className="text-slate-600 dark:text-slate-400">Check our FAQ for quick answers to common questions about the contract process.</p>
        <Button 
          variant="outline" 
          className="w-full"
          onClick={() => onNavigate?.("faq")}
        >
          View FAQ
        </Button>
      </motion.div>
    </div>
    <AdUnit slot="1742417619" />
  </motion.div>
);
