import React from "react";
import { SEOPageLayout } from "../components/seo-page-layout";
import { SEO } from "../components/seo";
import { CheckCircle2 } from "lucide-react";

export function EjariOnlinePage() {
  const faqs = [
    { q: "Can I register Ejari online in Dubai?", a: "Yes, Ejari registration and renewal can be done through Dubai Land Department channels such as the Ejari system and Dubai REST app, subject to required documents, fees, and approval." },
    { q: "Is binary Ejari registration free?", a: "Official Ejari registration involves government fees. However, our tool helps you prepare the tenancy contract document for free before you submit it to the DLD." },
    { q: "How long does Ejari online registration take?", a: "Once submitted through the Dubai REST app or the official portal, approval usually takes 1 to 2 working days if all documents are correct." }
  ];

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(f => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": { "@type": "Answer", "text": f.a }
    }))
  };

  return (
    <>
      <SEO 
        title="Ejari Online Dubai | Free Ejari Contract Preparation"
        description="Prepare your Ejari documents online in Dubai. Use our free tenancy contract generator, check required documents, and follow our step-by-step registration guide."
        canonical="/ejari-online"
        keywords="ejari online, ejari dubai, register ejari online, free ejari online dubai"
        schema={schema}
      />
      <SEOPageLayout 
        title="Ejari Online Dubai" 
        subtitle="Your complete guide to preparing and registering Ejari from home."
        faqs={faqs}
      >
        <div className="space-y-6">
          <section>
            <h2 className="text-2xl font-bold mb-4">How to Use Ejari Online in Dubai</h2>
            <p>
              Registering your lease with <strong>Ejari</strong> is a legal requirement in Dubai. 
              The system ensures that all rental contracts are transparent and documented by the <strong>Dubai Land Department (DLD)</strong>. 
              With modern digital platforms, you can now manage your <strong>Ejari online</strong> without visiting a typing center.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-semibold mb-3">Prepare Your Documents First</h3>
            <p>
              Before you start the official registration process, you need a correctly formatted <strong>Unified Tenancy Contract</strong>. 
              Our tool provides a <strong>free Ejari contract generator</strong> that follows official DLD standards. 
              Simply enter your landlord and tenant details to generate a PDF ready for signing.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-semibold mb-3">Official Registration Channels</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Dubai REST App:</strong> The most convenient way for tenants and owners to register leases directly.</li>
              <li><strong>Ejari Online System:</strong> Primarily used by property management companies and landlords.</li>
              <li><strong>Trustee Centers:</strong> Physical locations (typing centers) where you can register for a service fee.</li>
            </ul>
          </section>

          <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-2xl border border-blue-100 dark:border-blue-800">
            <h4 className="font-bold text-blue-800 dark:text-blue-300 mb-2">Important Notice on Fees</h4>
            <p className="text-sm text-blue-700 dark:text-blue-400">
              The official Ejari registration fee is currently <strong>AED 177.75</strong> for online submissions via the DLD portal. 
              If you use a self-service trustee center, additional service partner fees may apply. 
              Always ensure you are using the official <strong>Dubai Land Department</strong> website or app for payments.
            </p>
          </div>
        </div>
      </SEOPageLayout>
    </>
  );
}

export function EjariRegistrationPage() {
  const faqs = [
    { q: "What documents are required for Ejari registration?", a: "Typically, you need the original signed tenancy contract, tenant's Emirates ID, landlord's passport copy (and title deed), and a copy of the DEWA bill (for renewals)." },
    { q: "Can a tenant register Ejari alone?", a: "Yes, tenants can register Ejari themselves via the Dubai REST app by uploading the signed contract and required documents." }
  ];

  return (
    <>
      <SEO 
        title="Ejari Registration Dubai | Step-by-Step Guide"
        description="Complete guide to Ejari registration in Dubai. Checklist of required documents, fees, and instructions for online registration via Dubai REST app."
        canonical="/ejari-registration-dubai"
        keywords="ejari registration dubai, how to register ejari, ejari requirements"
      />
      <SEOPageLayout 
        title="Ejari Registration Dubai" 
        subtitle="A comprehensive guide to registering your rental contract with DLD."
        faqs={faqs}
      >
        <div className="space-y-6">
          <section>
            <h2 className="text-2xl font-bold mb-4">Ejari Registration Requirements</h2>
            <p>
              To complete your <strong>ejari registration in Dubai</strong>, you must provide specific documents 
              that verify the identity of both parties and the legality of the property. 
              Failure to register can result in issues with utility connections (DEWA) and legal disputes.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-semibold mb-3">Documents Checklist</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-xl">
                <h4 className="font-bold mb-2">For Tenants</h4>
                <ul className="text-sm list-disc pl-4 space-y-1">
                  <li>Original Tenancy Contract</li>
                  <li>Emirates ID (Front & Back)</li>
                  <li>Passport & Visa Copy</li>
                  <li>DEWA account number</li>
                </ul>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-xl">
                <h4 className="font-bold mb-2">For Landlords</h4>
                <ul className="text-sm list-disc pl-4 space-y-1">
                  <li>Title Deed of the property</li>
                  <li>Passport copy</li>
                  <li>Trade License (if commercial)</li>
                  <li>Power of Attorney (if applicable)</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-xl font-semibold mb-3">The Registration Process</h3>
            <ol className="list-decimal pl-6 space-y-3">
              <li><strong>Draft the Contract:</strong> Use our <strong>unified tenancy contract generator</strong> to create a compliant draft.</li>
              <li><strong>Signatures:</strong> Both the landlord and tenant must sign all pages.</li>
              <li><strong>Submission:</strong> Upload the scans to the <strong>Dubai REST app</strong> or visit an authorized Ejari center.</li>
              <li><strong>Payment:</strong> Pay the official fees (approx AED 177.75 - AED 220).</li>
              <li><strong>Approval:</strong> Download your <strong>Ejari certificate</strong> once approval is received via email.</li>
            </ol>
          </section>
        </div>
      </SEOPageLayout>
    </>
  );
}

export function UnifiedContractPage() {
  return (
    <>
      <SEO 
        title="Unified Tenancy Contract Dubai | Free Template"
        description="Download and generate the Unified Tenancy Contract for Dubai. Our tool follows the official DLD format required for all Ejari registrations."
        canonical="/unified-tenancy-contract-dubai"
        keywords="unified tenancy contract dubai, dubai tenancy contract template, ejari contract generator"
      />
      <SEOPageLayout 
        title="Unified Tenancy Contract Dubai" 
        subtitle="Generate the official standard contract required for Ejari."
      >
        <div className="space-y-6">
          <p>
            The <strong>Unified Tenancy Contract</strong> was introduced by the <strong>Dubai Land Department (DLD)</strong> 
            to standardize rental agreements across the emirate. This document is essential because 
            typing centers and the online Ejari system will only accept this specific format for registration.
          </p>

          <section>
            <h2 className="text-2xl font-bold mb-4">Why use the Unified Format?</h2>
            <ul className="space-y-4">
              <li className="flex gap-4">
                <CheckCircle2 className="w-6 h-6 text-green-500 shrink-0" />
                <span><strong>Legal Protection:</strong> Standard clauses protect both landlords and tenants as per Law No. 26 of 2007.</span>
              </li>
              <li className="flex gap-4">
                <CheckCircle2 className="w-6 h-6 text-green-500 shrink-0" />
                <span><strong>Ejari Ready:</strong> Guaranteed acceptance by DLD systems without formatting errors.</span>
              </li>
              <li className="flex gap-4">
                <CheckCircle2 className="w-6 h-6 text-green-500 shrink-0" />
                <span><strong>Transparency:</strong> Clearly outlines rent payment terms, security deposits, and maintenance responsibilities.</span>
              </li>
            </ul>
          </section>

          <section className="bg-slate-50 dark:bg-slate-900/50 p-8 rounded-3xl text-center">
            <h3 className="text-xl font-bold mb-4">Ready to generate your contract?</h3>
            <p className="mb-6 text-slate-600 dark:text-slate-400">Our free tool helps you fill exactly the fields required by DLD in the official unified layout.</p>
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl transition-all">
              Start Free Generator
            </button>
          </section>
        </div>
      </SEOPageLayout>
    </>
  );
}

export function EjariRenewalPage() {
  const faqs = [
    { q: "When should I renew my Ejari?", a: "It is recommended to renew your Ejari as soon as you sign your renewal tenancy contract. This ensures continuous utility service and legal protection." },
    { q: "What are the fees for Ejari renewal in Dubai?", a: "The official fee is AED 177.75 if done online via the DLD portal or Dubai REST app." }
  ];

  return (
    <>
      <SEO 
        title="Ejari Renewal Dubai | Guide & Process"
        description="Learn how to renew your Ejari online in Dubai. Check the required documents, fees, and step-by-step renewal process for 2026."
        canonical="/ejari-renewal-dubai"
        keywords="ejari renewal dubai, renew ejari online, ejari renewal fees"
      />
      <SEOPageLayout 
        title="Ejari Renewal Dubai" 
        subtitle="Keep your tenancy registration up to date with our renewal guide."
        faqs={faqs}
      >
        <div className="space-y-6">
          <h2 className="text-2xl font-bold mb-4">Online Ejari Renewal Process</h2>
          <p>
            Renewing your Ejari is now simpler than ever. Most tenants can complete the process in under 10 minutes 
            using the <strong>Dubai REST</strong> app. You will need your new tenancy contract, 
            DEWA premise number, and Emirates ID.
          </p>
        </div>
      </SEOPageLayout>
    </>
  );
}

export function EjariCancellationPage() {
  return (
    <>
      <SEO 
        title="Ejari Cancellation Dubai | Free Online Guide"
        description="Step-by-step guide on how to cancel Ejari in Dubai. Learn about the requirements and free online cancellation via Dubai REST."
        canonical="/ejari-cancellation-dubai"
        keywords="ejari cancellation dubai, how to cancel ejari online, ejari cancellation free"
      />
      <SEOPageLayout title="Ejari Cancellation Dubai" subtitle="Moving out? Don't forget to cancel your old Ejari.">
        <div className="space-y-6">
          <p>
            <strong>Ejari cancellation</strong> is required to clear the property record for the next tenant. 
            Landlords or previous tenants can trigger this through the <strong>Dubai REST</strong> app or at a trustee center. 
            Online cancellation is typically free.
          </p>
        </div>
      </SEOPageLayout>
    </>
  );
}

export function EjariFeesPage() {
  return (
    <>
      <SEO 
        title="Ejari Fees Dubai | 2026 Cost Guide"
        description="Detailed breakdown of Ejari registration and renewal fees in Dubai. Compare online vs typing center costs."
        canonical="/ejari-fees-dubai"
        keywords="ejari fees dubai, ejari registration cost, ejari price"
      />
      <SEOPageLayout title="Ejari Fees Dubai" subtitle="Everything you need to know about DLD registration costs.">
        <div className="space-y-6">
          <p>The standard fee for <strong>Ejari registration online</strong> is AED 177.75. If you visit a trustee center, the fee is approximately AED 220, which includes a service charge. Cancellation via the app is free of charge.</p>
        </div>
      </SEOPageLayout>
    </>
  );
}

export function EjariDocumentsPage() {
  return (
    <>
      <SEO 
        title="Ejari Documents Required | 2026 Checklist"
        description="Full checklist of documents required for Ejari registration in Dubai for tenants and landlords."
        canonical="/ejari-documents-required"
        keywords="ejari documents required, ejari checklist, what is needed for ejari"
      />
      <SEOPageLayout title="Ejari Documents Required" subtitle="Prepare these documents before you register.">
        <div className="space-y-6">
          <ul className="space-y-4">
            <li className="flex gap-4"><CheckCircle2 className="w-6 h-6 text-blue-500 shrink-0" /> <span>Original Tenancy Contract</span></li>
            <li className="flex gap-4"><CheckCircle2 className="w-6 h-6 text-blue-500 shrink-0" /> <span>Emirates ID of Tenant</span></li>
            <li className="flex gap-4"><CheckCircle2 className="w-6 h-6 text-blue-500 shrink-0" /> <span>Title Deed of the Property</span></li>
            <li className="flex gap-4"><CheckCircle2 className="w-6 h-6 text-blue-500 shrink-0" /> <span>Landlord's Passport Copy</span></li>
          </ul>
        </div>
      </SEOPageLayout>
    </>
  );
}

export function EjariCertificateDownloadPage() {
  return (
    <>
      <SEO 
        title="Ejari Certificate Download | Step-by-Step Help"
        description="How to download your official Ejari certificate online using your contract number or DEWA number."
        canonical="/ejari-certificate-download"
        keywords="ejari certificate download, how to download ejari certificate dubai"
      />
      <SEOPageLayout title="Ejari Certificate Download" subtitle="Get a digital copy of your certificate instantly.">
        <div className="space-y-6">
          <p>To download your <strong>Ejari certificate</strong>, visit the Dubai Land Department portal and enter your Ejari contract number or DEWA premise number. The digital certificate is universally accepted by DEWA, visa centers, and courts.</p>
        </div>
      </SEOPageLayout>
    </>
  );
}

export function EjariArabicGuidePage() {
  return (
    <>
      <SEO 
        title="إيجاري دبي | دليل تسجيل عقود الإيجار"
        description="دليل شامل حول نظام إيجاري في دبي. تعرف على كيفية تسجيل وتجديد وإلغاء عقود الإيجار، والأوراق المطلوبة والرسوم."
        canonical="/ejari-dubai-arabic"
        keywords="إيجاري دبي, تسجيل إيجاري, تجديد إيجاري, إلغاء إيجاري"
      />
      <SEOPageLayout 
        title="إيجاري دبي" 
        subtitle="دليلك الشامل لتسجيل عقود الإيجار في دبي"
      >
        <div className="space-y-6 text-right" dir="rtl">
          <section>
            <h2 className="text-2xl font-bold mb-4">ما هو نظام إيجاري؟</h2>
            <p>
              نظام <strong>إيجاري</strong> هو نظام ذكي أطلقته <strong>دائرة الأراضي والأملاك في دبي</strong> 
              لتنظيم العلاقة بين المؤجر والمستأجر. يضمن النظام توثيق كافة عقود الإيجار وحماية حقوق جميع الأطراف.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-semibold mb-3">طرق التسجيل</h3>
            <ul className="list-disc pr-6 space-y-2 text-slate-600 dark:text-slate-400">
              <li>تطبيق <strong>Dubai REST</strong>: الطريقة الأسهل للملاك والمستأجرين.</li>
              <li>مراكز أمين العقاري (مراكز الطباعة).</li>
              <li>نظام إيجاري عبر الإنترنت للشركات.</li>
            </ul>
          </section>
        </div>
      </SEOPageLayout>
    </>
  );
}
