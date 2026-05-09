/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { ContractFormData, initialFormData } from "../types/contract";
import { validateStep } from "../lib/validation";
import { generateContractPdf, sanitizeFilename } from "../lib/generateContractPdf";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Progress } from "./ui/progress";
import { ScrollArea } from "./ui/scroll-area";
import { StepContractType } from "./steps/step-contract-type";
import { StepParties } from "./steps/step-parties";
import { StepContactDetails } from "./steps/step-contact-details";
import { StepPropertyDetails } from "./steps/step-property-details";
import { StepContractDetails } from "./steps/step-contract-details";
import { StepAdditionalTerms } from "./steps/step-additional-terms";
import { ReviewSection } from "./review-section";
import { AdUnit } from "./ad-unit";
import { toast } from "sonner";
import { FileText, ChevronLeft, ChevronRight, Download, RefreshCw, Edit } from "lucide-react";

interface ContractWizardProps {
  isOpen: boolean;
  onClose: () => void;
  onAction?: () => void;
}

export function ContractWizard({ isOpen, onClose, onAction }: ContractWizardProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<ContractFormData>(initialFormData);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [pdfBlob, setPdfBlob] = useState<Blob | null>(null);
  const [pdfFilename, setPdfFilename] = useState<string>("");

  const totalSteps = 6;
  const progress = (step / (totalSteps + 1)) * 100;

  const updateFormData = (updates: Partial<ContractFormData>) => {
    setFormData((prev) => ({ ...prev, ...updates }));
  };

  const handleNext = () => {
    const errors = validateStep(step, formData);
    if (errors.length > 0) {
      errors.forEach((err) => toast.error(err));
      return;
    }
    
    // Trigger ad according to user request "after every next show ad"
    if (onAction) onAction();
    
    setStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setStep((prev) => prev - 1);
  };

  const handleGenerate = async () => {
    // Show ad before generation starts
    if (onAction) onAction();
    
    setIsGenerating(true);
    toast.info("Preparing your document...");
    
    // Give UI a chance to render the loading state
    await new Promise(resolve => setTimeout(resolve, 300));

    try {
      const blob = await generateContractPdf(formData, (msg) => {
        toast.info(msg, { duration: 1000 });
      });
      const url = URL.createObjectURL(blob);
      
      const tenant = sanitizeFilename(formData.tenantName || "tenant");
      const prop = sanitizeFilename(formData.propertyNo || "property");
      const filename = `tenancy-contract-${tenant}-${prop}.pdf`;

      setPdfBlob(blob);
      setPdfUrl(url);
      setPdfFilename(filename);
      
      // Auto-trigger for desktop only
      const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
      if (!isMobile) {
        const link = document.createElement("a");
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }

      setIsComplete(true);
      toast.success("Contract generated successfully!");
    } catch (error) {
      console.error("PDF Generation Error:", error);
      const message = error instanceof Error ? error.message : "Unknown error";
      toast.error(`Failed to generate PDF: ${message}`);
    } finally {
      setIsGenerating(false);
    }
  };

  const triggerDownload = async () => {
    if (!pdfUrl || !pdfBlob) return;
    
    const userAgent = navigator.userAgent;
    const isIOS = (/iPad|iPhone|iPod/.test(userAgent) && !(window as any).MSStream) || 
                  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const isSafari = /^((?!chrome|android).)*safari/i.test(userAgent);
    
    // Try Web Share API for iOS/Safari mobile first as it's the most native experience
    if (isIOS && navigator.share) {
      try {
        const file = new File([pdfBlob], pdfFilename, { type: 'application/pdf' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({
            files: [file],
            title: 'Tenancy Contract',
            text: 'Your generated Dubai Tenancy Contract'
          });
          return;
        }
      } catch (e) {
        console.warn("Share failed, falling back to window.open", e);
      }
    }

    if (isIOS || isSafari) {
      // For Safari/iOS, opening in a new tab is the most reliable way to trigger the native share/save sheet
      // especially when inside an iframe.
      const newWindow = window.open(pdfUrl, '_blank');
      if (!newWindow) {
        // If window.open was blocked, fallback to location change
        window.location.href = pdfUrl;
      }
    } else {
      const link = document.createElement("a");
      link.href = pdfUrl;
      link.download = pdfFilename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleReset = () => {
    if (pdfUrl) {
      URL.revokeObjectURL(pdfUrl);
    }
    setFormData(initialFormData);
    setStep(1);
    setIsComplete(false);
    setPdfUrl(null);
    setPdfBlob(null);
    setPdfFilename("");
  };

  const renderStep = () => {
    switch (step) {
      case 1: return <StepContractType data={formData} updateData={updateFormData} />;
      case 2: return <StepParties data={formData} updateData={updateFormData} />;
      case 3: return <StepContactDetails data={formData} updateData={updateFormData} />;
      case 4: return <StepPropertyDetails data={formData} updateData={updateFormData} />;
      case 5: return <StepContractDetails data={formData} updateData={updateFormData} />;
      case 6: return <StepAdditionalTerms data={formData} updateData={updateFormData} />;
      case 7: return <ReviewSection data={formData} />;
      default: return null;
    }
  };

  const isStepValid = validateStep(step, formData).length === 0;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[700px] h-[95dvh] sm:h-auto sm:max-h-[90dvh] flex flex-col p-0 overflow-hidden gap-0">
        <DialogHeader className="p-6 pb-2 flex-none">
          <div className="flex items-center justify-between mb-2">
            <DialogTitle className="text-xl font-bold flex items-center gap-2 text-slate-900 dark:text-slate-100">
              <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              {step <= totalSteps ? `Step ${step} of ${totalSteps}` : "Review Contract"}
            </DialogTitle>
            {formData.tenantName && (
              <div className="text-xs bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-2 py-1 rounded-full font-medium">
                {formData.tenantName} {formData.propertyNo ? `(${formData.propertyNo})` : ""}
              </div>
            )}
          </div>
          <DialogDescription className="text-slate-500 dark:text-slate-400">
            {step <= totalSteps 
              ? "Please fill in the details accurately. All data remains in your browser."
              : "Review all details before generating the final PDF."}
          </DialogDescription>
          <Progress value={progress} className="h-2 mt-4" />
        </DialogHeader>

        <div className="flex-1 overflow-y-auto px-6 min-h-0">
          {!isComplete && (
            <AdUnit slot="1742417619" format="horizontal" className="my-2" style={{ minHeight: '90px' }} />
          )}
          {isComplete ? (
            <div className="py-12 text-center space-y-6">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full flex items-center justify-center mx-auto">
                <Download className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">Contract Ready!</h3>
                <p className="text-muted-foreground dark:text-slate-400 max-w-xs mx-auto text-sm">
                  Your tenancy contract has been generated. Click the button below to download or open it.
                </p>
              </div>

              <div className="flex flex-col gap-3 max-w-xs mx-auto">
                <a 
                  href={pdfUrl || "#"} 
                  download={pdfFilename}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-blue-600 hover:bg-blue-700 h-12 text-lg gap-2 flex items-center justify-center rounded-lg text-white font-medium transition-all shadow-lg shadow-blue-200 active:scale-95"
                  onClick={(e) => {
                    const userAgent = navigator.userAgent;
                    const isIOS = (/iPad|iPhone|iPod/.test(userAgent) && !(window as any).MSStream) || 
                                  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
                    const isSafari = /^((?!chrome|android).)*safari/i.test(userAgent);
                    
                    if (isIOS || isSafari) {
                      // Safari and iOS often block the 'download' attribute on Blob URLs in iframes
                      // or require a direct user gesture for window.open
                      e.preventDefault();
                      triggerDownload();
                    }
                  }}
                >
                  <Download className="w-5 h-5" />
                  Download PDF
                </a>
                
                <div className="grid grid-cols-2 gap-2">
                  <Button onClick={() => setIsComplete(false)} variant="outline" className="gap-2">
                    <Edit className="w-4 h-4" />
                    Edit
                  </Button>
                  <Button onClick={handleReset} variant="ghost" className="gap-2">
                    <RefreshCw className="w-4 h-4" />
                    Reset
                  </Button>
                </div>
              </div>

              <AdUnit slot="1742417619" className="mt-4" responsive={false} style={{ display: 'inline-block', width: '300px', height: '250px' }} />

              <p className="text-[10px] text-slate-400 px-8">
                Note: If you are using a mobile browser (like Instagram or Facebook), 
                you may need to open this page in Safari or Chrome to download files.
              </p>
            </div>
          ) : (
            <div className="pb-6">
              {renderStep()}
            </div>
          )}
        </div>

        {!isComplete && (
          <DialogFooter className="p-6 pt-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 flex-none m-0 rounded-none">
            <div className="flex justify-between w-full">
              <Button
                variant="ghost"
                onClick={step === 1 ? onClose : handleBack}
                disabled={isGenerating}
                className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
              >
                {step === 1 ? "Cancel" : <><ChevronLeft className="w-4 h-4 mr-2" /> Back</>}
              </Button>
              
              {step <= totalSteps ? (
                <Button onClick={handleNext} disabled={!isStepValid} className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500">
                  Next <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              ) : (
                <Button 
                  onClick={handleGenerate} 
                  disabled={isGenerating}
                  className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 gap-2"
                >
                  {isGenerating ? "Generating..." : <><Download className="w-4 h-4" /> Generate PDF</>}
                </Button>
              )}
            </div>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
}
