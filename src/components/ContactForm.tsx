"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight, CheckCircle2, LoaderCircle } from "lucide-react";

type FormState = "idle" | "sending" | "success" | "error";

export function ContactForm() {
  const [state, setState] = useState<FormState>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("sending");
    setMessage("");

    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = Object.fromEntries(data.entries());

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to send your message.");
      setState("success");
      setMessage("Thanks — your inquiry has been sent. We’ll get back to you soon.");
      form.reset();
    } catch (error) {
      setState("error");
      setMessage(error instanceof Error ? error.message : "Something went wrong. Please email us directly.");
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>Your name<input name="name" required minLength={2} maxLength={80} placeholder="e.g. Alex Morgan" /></label>
        <label>Email address<input name="email" type="email" required maxLength={254} placeholder="you@example.com" /></label>
      </div>
      <label>What can we help with?
        <select name="subject" defaultValue="Website or web application">
          <option>Website or web application</option>
          <option>Mobile application</option>
          <option>UI/UX design</option>
          <option>AI and automation</option>
          <option>Other inquiry</option>
        </select>
      </label>
      <label>Tell us about your project<textarea name="message" required minLength={10} maxLength={5000} rows={5} placeholder="A little context about your idea, goals, timeline, or challenge..." /></label>
      <div className="honeypot" aria-hidden="true">
        <label>Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <div className="form-submit-row">
        <button className="button button-primary" type="submit" disabled={state === "sending"}>
          {state === "sending" ? <><LoaderCircle className="spin" size={17} /> Sending...</> : <>Send inquiry <ArrowUpRight size={17} /></>}
        </button>
        <span className="form-note">Your details are only used to respond to your inquiry.</span>
      </div>
      {message && (
        <p className={`form-message ${state}`} role="status">
          {state === "success" && <CheckCircle2 size={17} />}{message}
        </p>
      )}
    </form>
  );
}
