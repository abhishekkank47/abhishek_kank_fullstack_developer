"use client";

import { useState } from "react";

export default function CopyEmailButton({ email, doneLabel }: { email: string; doneLabel: string }) {
  const [label, setLabel] = useState("Copy the email address");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {}
    const prev = label;
    setLabel(doneLabel);
    setTimeout(() => setLabel(prev), 1600);
  };

  return (
    <button className="contact__copy m-btn-2" type="button" aria-label={label} onClick={copy}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M5 15V4h11" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
    </button>
  );
}
