import React, { useEffect, useRef } from "react";

interface AdUnitProps {
  client?: string;
  slot: string;
  format?: "auto" | "fluid" | "rectangle" | "vertical" | "horizontal";
  responsive?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Reusable Google AdSense Ad Unit
 * Improved to handle common SPA errors like "availableWidth=0" and duplicate pushes.
 */
export function AdUnit({
  client = "ca-pub-8571630244784747",
  slot,
  format = "auto",
  responsive = true,
  className = "",
  style = {},
}: AdUnitProps) {
  const adRef = useRef<HTMLModElement>(null);
  const initialized = useRef(false);

  // Default styles to prevent layout shifts (CLS)
  const defaultStyles: React.CSSProperties = {
    display: "block",
    minHeight: format === "horizontal" ? "90px" : "280px",
    width: "100%",
    ...style
  };

  const [refreshKey, setRefreshKey] = React.useState(0);

  useEffect(() => {
    // If the user stays for 8+ seconds, trigger a refresh by resetting the internal state
    const refreshTimer = setTimeout(() => {
      initialized.current = false;
      setRefreshKey(prev => prev + 1);
    }, 8000);

    return () => clearTimeout(refreshTimer);
  }, [slot, refreshKey]);

  useEffect(() => {
    // Prevent double initialization
    if (initialized.current) return;

    const pushAd = () => {
      try {
        if (adRef.current && !adRef.current.hasAttribute("data-adsbygoogle-status")) {
          const width = adRef.current.offsetWidth;
          
          if (width > 0) {
            // @ts-ignore
            (window.adsbygoogle = window.adsbygoogle || []).push({});
            initialized.current = true;
          } else {
            // If width is 0, wait and try again once (handle hidden tab or collapsed container)
            setTimeout(pushAd, 1500);
          }
        }
      } catch (e) {
        console.error("AdSense Error:", e);
      }
    };

    // Slight delay to ensure DOM and layout are settled
    const timer = setTimeout(pushAd, 300);

    return () => {
      clearTimeout(timer);
    };
  }, [slot]); // Re-run if slot changes

  return (
    <div className={`ad-container my-8 mx-auto flex justify-center w-full clear-both ${className}`} style={{ minHeight: defaultStyles.minHeight }}>
      <ins
        key={refreshKey}
        ref={adRef}
        className="adsbygoogle"
        style={defaultStyles}
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive={responsive ? "true" : "false"}
      />
    </div>
  );
}
