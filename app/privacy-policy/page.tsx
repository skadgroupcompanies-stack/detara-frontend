import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/sections/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy | DETARA",
  description:
    "How DETARA LTD collects, uses, retains, and protects your personal data under UK GDPR.",
};

const MAIL_LINK = (
  <a
    href="mailto:hello@detara.store"
    className="border-b border-ink/40 text-ink transition-colors hover:border-ink"
  >
    hello@detara.store
  </a>
);

const SECTIONS: LegalSection[] = [
  {
    number: "01",
    id: "data-controller",
    title: "Data Controller",
    body: (
      <>
        DETARA LTD, London, United Kingdom, is the data controller for personal data collected
        through this website. Contact: {MAIL_LINK}
      </>
    ),
  },
  {
    number: "02",
    id: "data-we-collect",
    title: "Data We Collect",
    body: "We collect: name, email address, phone number, shipping address, and order details when you place an order or contact us. We may also collect browsing data (IP address, browser type) for analytics purposes.",
  },
  {
    number: "03",
    id: "how-we-use-your-data",
    title: "How We Use Your Data",
    body: "Your data is used to: process and fulfill your orders, communicate order status updates, respond to inquiries, and improve our services. We do not sell your personal data to third parties.",
  },
  {
    number: "04",
    id: "data-retention",
    title: "Data Retention",
    body: "Order data is retained for 7 years as required by UK accounting regulations. Contact form submissions are retained for 2 years. You may request deletion of your data at any time, subject to legal retention requirements.",
  },
  {
    number: "05",
    id: "your-rights",
    title: "Your Rights (UK GDPR)",
    body: (
      <>
        Under UK GDPR, you have the right to: access your personal data, correct inaccurate data,
        request deletion, restrict processing, and data portability. To exercise these rights,
        contact {MAIL_LINK}.
      </>
    ),
  },
  {
    number: "06",
    id: "cookies",
    title: "Cookies",
    body: "We use essential cookies for website functionality and analytics cookies to understand how visitors use our site. You may disable non-essential cookies in your browser settings.",
  },
  {
    number: "07",
    id: "security",
    title: "Security",
    body: "We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction.",
  },
  {
    number: "08",
    id: "contact",
    title: "Contact",
    body: <>For privacy-related inquiries, contact our Data Protection team at {MAIL_LINK}.</>,
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      lastUpdated="January 2026"
      intro="DETARA LTD is committed to safeguarding your privacy and handling your personal data transparently in accordance with UK GDPR."
      sections={SECTIONS}
      crossLink={{ label: "Read Terms & Conditions", href: "/terms-and-conditions" }}
    />
  );
}
