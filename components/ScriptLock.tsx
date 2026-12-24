"use client";

import { useEffect } from "react";

// A second, stricter lock on scripts, added once the page has finished loading.
//
// Next.js needs the small scripts written inside each page, so the main rule
// (lib/security-headers.ts) has to allow them. They're only needed while the
// page loads. After that, this adds a rule allowing only our own script files,
// so a script or a "javascript:" link slipped into the page later can't run.
// A rule can only ever be tightened this way, never loosened.
export default function ScriptLock() {
  useEffect(() => {
    // The development tools need looser rules than the real site
    if (process.env.NODE_ENV !== "production") return;
    const id = "script-lock";
    const lock = () => {
      if (document.getElementById(id)) return;
      const rule = document.createElement("meta");
      rule.id = id;
      rule.httpEquiv = "Content-Security-Policy";
      rule.content = "script-src 'self'; script-src-attr 'none'";
      document.head.append(rule);
    };
    if (document.readyState === "complete") lock();
    else window.addEventListener("load", lock, { once: true });
    return () => window.removeEventListener("load", lock);
  }, []);
  return null;
}
