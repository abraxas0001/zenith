"use client";

import { useEffect, useRef, useState } from "react";
import { ZenithLocaleHeadline } from "@/components/brand/ZenithLocaleHeadline";
import { siteContent } from "@/data/siteContent";
import type { LeadPayload } from "@/lib/leadSchema";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    hj?: (...args: unknown[]) => void;
  }
}

export function ContactCTA() {
  const interestOptions = [
    { value: "buchenalli", label: "Buchenalli" },
    { value: "hallikhed", label: "Hallikhed" },
    { value: "both", label: "Both Properties" },
  ] as const;
  const [formData, setFormData] = useState<LeadPayload>({
    name: "",
    phone: "",
    interest: "both",
    preferredVisitDay: "",
    website: "",
  });
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<{
    type: "idle" | "success" | "error" | "loading";
    message: string;
  }>({ type: "idle", message: "" });

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (!dropdownRef.current?.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const trackLeadSubmission = (payload: LeadPayload) => {
    if (typeof window === "undefined") {
      return;
    }

    window.gtag?.("event", "lead_submit", {
      event_category: "Lead",
      event_label: payload.interest,
      value: 1,
    });

    window.hj?.("event", "lead_submit");
  };

  const submitLead = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus({ type: "loading", message: "Submitting your inquiry..." });

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = (await response.json()) as { ok: boolean; message: string };

      if (!response.ok || !data.ok) {
        throw new Error(data.message || "Could not submit the form.");
      }

      setStatus({
        type: "success",
        message: "Thanks. Our team will contact you shortly.",
      });
      trackLeadSubmission(formData);
      setFormData({
        name: "",
        phone: "",
        interest: "both",
        preferredVisitDay: "",
        website: "",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Submission failed. Please try again.",
      });
    }
  };

  return (
    <section id="contact" className="section-card cta-panel p-4 md:p-10">
      <p className="vintage-label">Private visits</p>
      <h2 className="display-font mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
        Plan your site visit with Zenith
      </h2>
      <ZenithLocaleHeadline
        left="Buchenalli"
        right="Hallikhed"
        as="p"
        className="mt-2 text-[clamp(1.05rem,3vw,1.55rem)]"
      />
      <p className="mt-2 max-w-2xl text-sm text-amber-100/80">
        {siteContent.contact.note}
      </p>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <a
          href={`tel:${siteContent.contact.phone.replace(/\s+/g, "")}`}
          className="btn btn-light"
        >
          Call {siteContent.contact.phone}
        </a>
        <a
          href="https://wa.me/917995248886"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-outline-light"
        >
          Message on WhatsApp
        </a>
      </div>
      <form onSubmit={submitLead} className="mt-6 grid gap-3 md:grid-cols-2">
        <input
          type="text"
          value={formData.name}
          onChange={(event) =>
            setFormData((prev) => ({ ...prev, name: event.target.value }))
          }
          placeholder="Your name"
          required
          className="input-field"
        />
        <input
          type="tel"
          value={formData.phone}
          onChange={(event) =>
            setFormData((prev) => ({ ...prev, phone: event.target.value }))
          }
          placeholder="Phone number"
          required
          className="input-field"
        />
        <div ref={dropdownRef} className="relative md:col-span-1">
          <button
            type="button"
            className="input-field select-trigger"
            aria-haspopup="listbox"
            aria-expanded={isDropdownOpen}
            onClick={() => setIsDropdownOpen((prev) => !prev)}
          >
            <span>
              {interestOptions.find((option) => option.value === formData.interest)
                ?.label ?? "Select property"}
            </span>
            <span className={`select-chevron${isDropdownOpen ? " open" : ""}`} />
          </button>
          {isDropdownOpen ? (
            <ul className="select-menu" role="listbox">
              {interestOptions.map((option) => (
                <li key={option.value} role="option" aria-selected={formData.interest === option.value}>
                  <button
                    type="button"
                    className="select-option"
                    onClick={() => {
                      setFormData((prev) => ({ ...prev, interest: option.value }));
                      setIsDropdownOpen(false);
                    }}
                  >
                    {option.label}
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        <input
          type="text"
          value={formData.preferredVisitDay}
          onChange={(event) =>
            setFormData((prev) => ({
              ...prev,
              preferredVisitDay: event.target.value,
            }))
          }
          placeholder="Preferred site visit day"
          required
          className="input-field"
        />
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          value={formData.website ?? ""}
          onChange={(event) =>
            setFormData((prev) => ({
              ...prev,
              website: event.target.value,
            }))
          }
          className="hidden"
        />
        <button
          type="submit"
          disabled={status.type === "loading"}
          className="btn btn-light md:col-span-2"
        >
          {status.type === "loading" ? "Submitting..." : "Submit Inquiry"}
        </button>
        {status.type !== "idle" ? (
          <p
            className={`text-sm md:col-span-2 ${
              status.type === "success" ? "text-emerald-200" : "text-rose-200"
            }`}
          >
            {status.message}
          </p>
        ) : null}
      </form>
    </section>
  );
}
