"use client";

import { useEffect, useId, useRef, useState } from "react";

declare global {
  interface Window {
    hbspt?: { forms: { create: (options: Record<string, unknown>) => void } };
  }
}

const SCRIPT_SRC = "https://js.hsforms.net/forms/embed/v2.js";
let loading: Promise<void> | null = null;

function loadHubSpot() {
  if (window.hbspt) return Promise.resolve();
  loading ??= new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = SCRIPT_SRC;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      loading = null;
      reject(new Error("HubSpot forms script failed to load"));
    };
    document.head.appendChild(script);
  });
  return loading;
}

/*
 * HubSpot draws the form inside its own frame, so the site's styles can't reach
 * it: these rules are injected into that frame to match the site (Source Sans 3,
 * navy ink, orange accents, rounded fields).
 */
const FORM_CSS = `
@import url("https://fonts.googleapis.com/css2?family=Source+Sans+3:wght@300;400;600&display=swap");
html, body { background: transparent; margin: 0; }
body, form, input, select, textarea, button { font-family: "Source Sans 3", Arial, sans-serif; }
form { color: #000; }
fieldset { max-width: none !important; }
.hs-form-field { margin: 0 0 20px; }
.hs-form-field > label { display: block; margin-bottom: 6px; font-size: 15px; font-weight: 600; color: #000; }
.hs-form-required { margin-left: 2px; color: #cc4316; }
.input { margin: 0 !important; }
input[type="text"], input[type="email"], input[type="tel"], select, textarea {
  box-sizing: border-box; width: 100% !important; height: auto !important; min-height: 48px;
  padding: 12px 14px !important; font-size: 16px; line-height: 1.4; font-weight: 300;
  color: #000; background: #fff; border: 1px solid #c7c2c7; border-radius: 8px; transition: border-color 0.2s;
}
input:hover, select:hover, textarea:hover { border-color: #667290; }
input:focus, select:focus, textarea:focus { outline: 2px solid #ff5b29; outline-offset: 1px; border-color: transparent; }
.inputs-list { list-style: none; margin: 0; padding: 0; }
.hs-form-booleancheckbox-display { display: flex; gap: 10px; align-items: flex-start; font-size: 14px; font-weight: 300; }
.hs-form-booleancheckbox-display input { margin-top: 3px; accent-color: #001446; }
.legal-consent-container, .legal-consent-container p { font-size: 13px; line-height: 1.55; font-weight: 300; color: #4d5a7d; }
.legal-consent-container a { color: #cc4316; }
.hs-error-msgs { list-style: none; margin: 6px 0 0; padding: 0; }
.hs-error-msg, .hs-error-msgs label { font-size: 13px; font-weight: 400; color: #cc4316; }
.hs_submit { margin-top: 28px; }
.hs-button {
  padding: 14px 30px; font-size: 16px; font-weight: 600; color: #fff; background: #001446;
  border: 0; border-radius: 999px; cursor: pointer; transition: background 0.2s;
}
.hs-button:hover, .hs-button:focus-visible { background: #3050a2; }
.hs-button:focus-visible { outline: 2px solid #ff5b29; outline-offset: 2px; }
.submitted-message { font-size: 18px; line-height: 1.5; font-weight: 300; color: #000; }
`;

/** A form from Klaveness' HubSpot account (the same forms as on the old site). */
export function HubSpotForm({
  portalId,
  formId,
  region = "na1",
  fallback,
}: {
  portalId: string;
  formId: string;
  region?: string;
  /** Shown if HubSpot can't be reached (e.g. blocked by a content blocker). */
  fallback: React.ReactNode;
}) {
  const target = `hs-form-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const ref = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    loadHubSpot()
      .then(() => {
        if (cancelled || !ref.current) return;
        ref.current.innerHTML = "";
        window.hbspt?.forms.create({ portalId, formId, region, target: `#${target}`, css: FORM_CSS });
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, [portalId, formId, region, target]);

  if (failed) return <>{fallback}</>;
  return <div id={target} ref={ref} className="min-h-[36rem]" />;
}
