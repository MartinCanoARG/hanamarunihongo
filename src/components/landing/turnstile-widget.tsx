"use client";

import Script from "next/script";
import { useEffect, useId, useRef, useState } from "react";

type TurnstileWidgetProps = {
  siteKey: string;
  onTokenChange: (token: string) => void;
  resetSignal?: number;
};

export function TurnstileWidget({ siteKey, onTokenChange, resetSignal = 0 }: TurnstileWidgetProps) {
  const elementId = useId().replace(/:/g, "");
  const widgetRef = useRef<string | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!loaded || !window.turnstile || widgetRef.current) {
      return;
    }

    widgetRef.current = window.turnstile.render(`#${elementId}`, {
      sitekey: siteKey,
      theme: "light",
      callback: (token) => onTokenChange(token),
      "expired-callback": () => onTokenChange(""),
      "error-callback": () => onTokenChange(""),
    });

    return () => {
      if (widgetRef.current && window.turnstile?.remove) {
        window.turnstile.remove(widgetRef.current);
        widgetRef.current = null;
      }
    };
  }, [elementId, loaded, onTokenChange, siteKey]);

  useEffect(() => {
    if (resetSignal > 0 && widgetRef.current && window.turnstile?.reset) {
      window.turnstile.reset(widgetRef.current);
      onTokenChange("");
    }
  }, [onTokenChange, resetSignal]);

  return (
    <>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="afterInteractive"
        onLoad={() => setLoaded(true)}
      />
      <div id={elementId} className="min-h-16" />
    </>
  );
}
