"use client";

import { useState } from "react";

export default function ContactForm({ dataSent }: { dataSent: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("sending");
    const form = event.currentTarget;
    const body = Object.fromEntries(new FormData(form).entries());
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error("bad");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <form className="contact__form" method="post" onSubmit={onSubmit}>
      <div className="m-field">
        <label className="m-field__label" htmlFor="contact-scope">Looking for</label>
        <select className="m-field__control" id="contact-scope" name="scope">
          <option>Full-time role</option>
          <option>Contract work</option>
          <option>Freelance project</option>
          <option>Just saying hi</option>
        </select>
      </div>
      <div className="m-field">
        <label className="m-field__label" htmlFor="contact-name">Your name</label>
        <input className="m-field__control" id="contact-name" name="name" type="text" autoComplete="name" placeholder="Your name" required />
      </div>
      <div className="m-field">
        <label className="m-field__label" htmlFor="contact-email">Email</label>
        <input className="m-field__control" id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
      </div>
      <div className="m-field">
        <label className="m-field__label" htmlFor="contact-message">Message</label>
        <textarea className="m-field__control" id="contact-message" name="message" rows={4} placeholder="What are you building, and what does success look like?"></textarea>
      </div>
      <div className="contact__send">
        <button className="m-btn" type="submit"><span className="m-btn__label">Send the note</span></button>
        <p className="contact__status m-text" role="status" aria-live="polite">
          {status === "sent" ? dataSent : status === "sending" ? "Sending…" : ""}
        </p>
      </div>
    </form>
  );
}
