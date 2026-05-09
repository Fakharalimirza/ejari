import React, { useState, useEffect } from "react";
import { AdUnit } from "./ad-unit";
import { X } from "lucide-react";
import { Button } from "./ui/button";
import { motion, AnimatePresence } from "motion/react";

interface InterstitialAdProps {
  isOpen: boolean;
  onClose: () => void;
}

export function InterstitialAd({ isOpen, onClose }: InterstitialAdProps) {
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    if (!isOpen) return;
    
    setCountdown(5);
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
      >
        <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-2xl">
          <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-900/50">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Advertisement</span>
            {countdown === 0 ? (
              <Button variant="ghost" size="icon-sm" onClick={onClose} className="rounded-full hover:bg-slate-200 dark:hover:bg-slate-800">
                <X className="w-5 h-5" />
              </Button>
            ) : (
              <span className="text-xs font-medium text-slate-500 bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full">
                Close in {countdown}s
              </span>
            )}
          </div>
          
          <div className="p-8 flex flex-col items-center justify-center min-h-[400px]">
             <AdUnit 
                slot="1742417619" 
                responsive={false} 
                style={{ width: '300px', height: '250px' }} 
                className="my-0"
             />
             <p className="mt-8 text-sm text-slate-500 text-center max-w-md">
               Support our service by viewing this ad. You can download your contract for free immediately after.
             </p>
          </div>
          
          <div className="p-4 bg-slate-50 dark:bg-slate-900/50 border-t border-slate-100 dark:border-slate-800">
            <Button 
                className="w-full h-12 text-lg font-bold rounded-xl" 
                onClick={onClose}
                disabled={countdown > 0}
            >
              {countdown > 0 ? `Please Wait (${countdown}s)` : "Continue to Site"}
            </Button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
