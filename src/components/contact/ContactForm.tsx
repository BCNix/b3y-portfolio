"use client";

import { useEffect, useRef, useState } from "react";
import { contactTopics, type ContactTopic } from "@/data/site";
import Turnstile from "@/components/contact/Turnstile";

type Status =
  | { state: "idle" }
  | { state: "sending" }
  | { state: "sent"; ticket: string }
  | { state: "error"; message: string };

const FAILED =
  "Your ticket didn't go through. Please try again, or email me directly.";
const STILL_CHECKING =
  "The spam check hasn't finished. Wait a few seconds and submit again, or email me directly.";

const label = "block font-mono text-xs tracking-wider text-[#5c574c] uppercase";

export default function ContactForm() {
  const [topic, setTopic] = useState<ContactTopic["id"]>("job");
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [touched, setTouched] = useState(false); // load the spam check on first use
  const [attempt, setAttempt] = useState(0); // each spam check works only once

  const thanksRef = useRef<HTMLParagraphElement>(null);

  const queue = contactTopics.find((t) => t.id === topic)?.label;
  const sent = status.state === "sent";

  useEffect(() => {
    if (sent) thanksRef.current?.focus();
  }, [sent]);

  async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    if (!data["cf-turnstile-response"]) {
      setTouched(true);
      setStatus({ state: "error", message: STILL_CHECKING });
      return;
    }

    setStatus({ state: "sending" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const { ticket } = (await response.json()) as { ticket: string };
      setStatus({ state: "sent", ticket });
    } catch {
      setStatus({ state: "error", message: FAILED });
      setAttempt((n) => n + 1);
    }
  }

  return (
    <div className="ticket">
      <span aria-hidden="true" className="pinned-tape" />

      <div className="ticket-head">
        <span className="font-mono text-xs tracking-wider uppercase">
          {sent ? `Ticket #${status.ticket} · Received` : "New ticket"}
        </span>
        <span className="ticket-status" data-sent={sent || undefined}>
          {sent ? "Received" : "Open"}
        </span>
      </div>

      {sent ? (
        <div role="status" className="p-8">
          <p ref={thanksRef} tabIndex={-1} className="text-2xl outline-none">
            Thanks, your ticket is in.
          </p>
          <p className="mt-3 text-[#5c574c]">
            I read every one myself and reply by email.
          </p>
          <button
            type="button"
            onClick={() => setStatus({ state: "idle" })}
            className="mt-6 border-b border-[#d9d2c2] font-mono text-xs tracking-wider text-[#5c574c] uppercase hover:text-[#1d1b16]"
          >
            Open another
          </button>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          onFocus={() => setTouched(true)}
          className="space-y-6 p-7"
        >
          <fieldset>
            <legend className={label}>Type</legend>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {contactTopics.map((t) => (
                <label
                  key={t.id}
                  data-pigment={t.pigment}
                  className="topic-chip"
                >
                  <input
                    type="radio"
                    name="topic"
                    value={t.id}
                    checked={topic === t.id}
                    onChange={() => setTopic(t.id)}
                    className="sr-only"
                  />
                  {t.label}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="grid gap-6 sm:grid-cols-2">
            <label className={label}>
              Requester
              <input
                name="name"
                required
                maxLength={100}
                autoComplete="name"
                placeholder="Your name"
                className="contact-field"
              />
            </label>
            <label className={label}>
              Reply to
              <input
                name="email"
                type="email"
                required
                maxLength={254}
                autoComplete="email"
                placeholder="you@company.com"
                className="contact-field"
              />
            </label>
          </div>

          <label className={label}>
            Subject
            <input
              name="subject"
              required
              maxLength={120}
              placeholder="e.g. Frontend developer role at Acme"
              className="contact-field"
            />
          </label>

          <label className={label}>
            Description
            <textarea
              name="message"
              required
              maxLength={5000}
              rows={2}
              className="contact-field"
            />
          </label>

          <dl className="flex flex-wrap gap-x-8 gap-y-1 border-t border-[#d9d2c2] pt-4 text-[0.95rem]">
            <div className="flex gap-3">
              <dt className={label}>Assignee</dt>
              <dd>Biely</dd>
            </div>
            <div className="flex gap-3">
              <dt className={label}>Queue</dt>
              <dd>{queue}</dd>
            </div>
          </dl>

          {status.state === "error" && (
            <p role="alert" className="text-[0.95rem] text-[#9b3d2a]">
              {status.message}
            </p>
          )}

          <div className="flex flex-wrap items-end justify-between gap-5">
            {touched && <Turnstile key={attempt} />}
            <button
              type="submit"
              disabled={status.state === "sending"}
              className="ml-auto bg-[#1d1b16] px-4.5 py-3 font-medium text-sheet hover:opacity-90 disabled:opacity-60"
            >
              {status.state === "sending" ? "Submitting…" : "Submit ticket →"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
