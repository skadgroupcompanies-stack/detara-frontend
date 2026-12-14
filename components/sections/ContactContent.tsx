"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, ArrowUpRight, CheckCircle2, ChevronDown, Clock, Mail } from "lucide-react";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import type { FaqItem } from "@/data/categories";

const JEWELRY_TYPES = [
  "Engagement Ring",
  "Diamond Stud Earrings",
  "Tennis Bracelet",
  "Diamond Band / Eternity Ring",
  "Diamond Pendant",
  "Custom Jewelry",
  "Other",
];

export default function ContactContent({ faqs }: { faqs: FaqItem[] }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [jewelryType, setJewelryType] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (honeypot.trim().length > 0) return;
    if (!fullName.trim() || !email.trim() || !message.trim()) return;

    setSubmittedName(fullName.trim());
    setFullName("");
    setEmail("");
    setJewelryType("");
    setMessage("");
  };

  return (
    <>
      {/* Support Cards */}
      <section aria-label="Direct support channels" className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
        {/* WhatsApp Support */}
        <div className="flex flex-col justify-between border border-line bg-white p-6 sm:p-8">
          <div>
            <span className="inline-flex size-10 items-center justify-center rounded-sm bg-[#25D366] text-white">
              <WhatsAppIcon className="size-5" />
            </span>
            <h2 className="mt-5 font-serif text-2xl font-normal text-ink">WhatsApp Support</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Chat with us directly for fast responses on orders, custom jewelry, and product
              questions.
            </p>
            <a
              href="https://wa.me/442046148575"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-sm font-medium text-ink transition-colors hover:text-muted"
            >
              +44 20 4614 8575
            </a>
          </div>
          <a
            href="https://wa.me/442046148575"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center justify-center gap-2 border border-ink bg-ink px-5 py-3 text-xs uppercase tracking-[1.6px] text-cream transition-colors hover:bg-ink/85"
          >
            <span>Open WhatsApp</span>
            <ArrowUpRight className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>

        {/* Email Support */}
        <div className="flex flex-col justify-between border border-line bg-white p-6 sm:p-8">
          <div>
            <span className="inline-flex size-10 items-center justify-center rounded-sm border border-line bg-cream text-ink">
              <Mail className="size-5" strokeWidth={1.5} aria-hidden="true" />
            </span>
            <h2 className="mt-5 font-serif text-2xl font-normal text-ink">Email Support</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Send us an email for detailed inquiries, order support, or custom jewelry
              consultations.
            </p>
            <a
              href="mailto:hello@detara.store"
              className="mt-4 inline-block break-all text-sm font-medium text-ink transition-colors hover:text-muted"
            >
              hello@detara.store
            </a>
          </div>
          <a
            href="mailto:hello@detara.store"
            className="mt-6 inline-flex items-center justify-center gap-2 border border-line bg-cream px-5 py-3 text-xs uppercase tracking-[1.6px] text-ink transition-colors hover:border-ink"
          >
            <span>Send Email</span>
            <ArrowUpRight className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>

        {/* Business Hours */}
        <div className="flex flex-col justify-between border border-line bg-white p-6 sm:p-8">
          <div>
            <span className="inline-flex size-10 items-center justify-center rounded-sm border border-line bg-cream text-ink">
              <Clock className="size-5" strokeWidth={1.5} aria-hidden="true" />
            </span>
            <h2 className="mt-5 font-serif text-2xl font-normal text-ink">Business Hours</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Our customer care team is available during the following hours:
            </p>
            <div className="mt-4 border-t border-line pt-4 text-sm text-ink">
              <p className="font-medium">Monday &ndash; Friday</p>
              <p className="mt-0.5 text-muted">9:00 AM &ndash; 6:00 PM (UK Time)</p>
            </div>
          </div>
          <p className="mt-6 border border-line bg-sand/45 px-4 py-3 text-xs leading-relaxed text-ink">
            We aim to respond to all inquiries within 4 business hours.
          </p>
        </div>
      </section>

      {/* Send a Message Form */}
      <section
        aria-labelledby="contact-form-heading"
        className="mt-12 grid grid-cols-1 gap-8 border border-line bg-white p-6 sm:mt-16 sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14"
      >
        <div className="flex flex-col justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[2.4px] text-muted">Send a Message</p>
            <h2
              id="contact-form-heading"
              className="mt-2 font-serif text-3xl font-normal leading-tight text-ink sm:text-[42px]"
            >
              How can we help?
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
              Whether you are commissioning a bespoke ring, checking an existing order, or seeking
              guidance on diamond grading, share a few details below.
            </p>
          </div>

          <div className="mt-8 border-t border-line pt-5 text-xs text-muted">
            <p>
              Or reach us directly at{" "}
              <a
                href="mailto:hello@detara.store"
                className="border-b border-ink/40 text-ink transition-colors hover:border-ink"
              >
                hello@detara.store
              </a>
            </p>
          </div>
        </div>

        <div>
          {submittedName ? (
            <div className="flex h-full flex-col items-start justify-center border border-line bg-cream/60 p-6 sm:p-8">
              <CheckCircle2 className="size-7 text-forest" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="mt-4 font-serif text-2xl font-normal text-ink">
                Thank you, {submittedName}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Your inquiry has been received. A member of our client care team will respond
                within 4 business hours (Monday &ndash; Friday, 9:00 AM &ndash; 6:00 PM UK Time).
              </p>
              <button
                type="button"
                onClick={() => setSubmittedName(null)}
                className="mt-6 border border-line bg-white px-5 py-2.5 text-xs uppercase tracking-[1.4px] text-ink transition-colors hover:border-ink"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-full-name"
                    className="block text-[11px] uppercase tracking-[1.4px] text-muted"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-full-name"
                    name="fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className="mt-1.5 w-full border border-line bg-cream px-3.5 py-3 text-sm text-ink placeholder:text-muted/70 outline-none transition-colors focus:border-ink"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[11px] uppercase tracking-[1.4px] text-muted"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full border border-line bg-cream px-3.5 py-3 text-sm text-ink placeholder:text-muted/70 outline-none transition-colors focus:border-ink"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-jewelry-type"
                  className="block text-[11px] uppercase tracking-[1.4px] text-muted"
                >
                  Jewelry Type
                </label>
                <select
                  id="contact-jewelry-type"
                  name="jewelryType"
                  value={jewelryType}
                  onChange={(e) => setJewelryType(e.target.value)}
                  className="mt-1.5 w-full border border-line bg-cream px-3.5 py-3 text-sm text-ink outline-none transition-colors focus:border-ink"
                >
                  <option value="">Select jewelry type</option>
                  {JEWELRY_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[11px] uppercase tracking-[1.4px] text-muted"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your order, preferred diamond cut, or question..."
                  className="mt-1.5 w-full resize-y border border-line bg-cream px-3.5 py-3 text-sm text-ink placeholder:text-muted/70 outline-none transition-colors focus:border-ink"
                />
              </div>

              {/* Honeypot field */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="contact-website">Leave this field empty</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <button
                type="submit"
                className="group inline-flex w-full items-center justify-center gap-2.5 bg-ink px-7 py-3.5 text-xs uppercase tracking-[2px] text-cream transition-colors hover:bg-ink/85 sm:w-auto"
              >
                <span>Send Message</span>
                <ArrowRight
                  className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section aria-labelledby="contact-faq-heading" className="mx-auto mt-16 max-w-4xl sm:mt-20">
        <div className="text-center">
          <p className="text-[11px] uppercase tracking-[2.4px] text-muted">
            Frequently Asked Questions
          </p>
          <h2
            id="contact-faq-heading"
            className="mt-2 font-serif text-3xl font-normal text-ink sm:text-[42px]"
          >
            Find quick answers
          </h2>
          <p className="mt-2.5 text-xs leading-relaxed text-muted sm:text-sm">
            Browse our most commonly asked questions about diamonds, orders, shipping, and returns.
          </p>
        </div>

        <div className="mt-8 border-t border-line">
          {faqs.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.question} className="border-b border-line">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between py-5 text-left text-sm text-ink transition-colors hover:text-muted sm:text-base"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`size-4 shrink-0 text-muted transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </button>
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-5 pr-8 text-xs leading-relaxed text-muted sm:text-sm">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
