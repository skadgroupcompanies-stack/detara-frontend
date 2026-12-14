import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/sections/LegalPage";

export const metadata: Metadata = {
  title: "Terms & Conditions | DETARA",
  description:
    "Terms and Conditions governing your use of DETARA and the purchase of made-to-order diamond jewellery from DETARA LTD.",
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
    id: "general",
    title: "General",
    body: "These Terms and Conditions govern your use of the DETARA website and the purchase of products from DETARA LTD, a company registered in the United Kingdom. By placing an order, you agree to these terms in full. DETARA reserves the right to update these terms at any time.",
  },
  {
    number: "02",
    id: "products",
    title: "Products",
    body: "All DETARA jewelry is made to order. Products are crafted to your specifications and may vary slightly from images shown on the website. Diamond certifications (IGI/GIA) are included with every purchase.",
  },
  {
    number: "03",
    id: "pricing",
    title: "Pricing",
    body: "All prices are displayed in the currency shown at checkout. Prices include applicable taxes where required. DETARA reserves the right to change prices at any time without notice.",
  },
  {
    number: "04",
    id: "orders-and-payment",
    title: "Orders & Payment",
    body: "Orders are confirmed upon receipt of full payment. Production begins only after payment is verified. Your order number must be used as the payment reference.",
  },
  {
    number: "05",
    id: "production-and-delivery",
    title: "Production & Delivery",
    body: "Standard production time is 3–5 weeks from order confirmation. Delivery is via insured courier. All shipments are fully insured for the declared value.",
  },
  {
    number: "06",
    id: "returns-and-refunds",
    title: "Returns & Refunds",
    body: "As all pieces are made to order, returns are accepted only for manufacturing defects. Please refer to our Refund Policy for full details. Custom jewelry orders are non-refundable.",
  },
  {
    number: "07",
    id: "promotions-and-discount-codes",
    title: "Promotions & Discount Codes",
    body: "Promotional offers, such as seasonal edits, apply only to selected pieces marked as included on the website, and only for the stated promotional period. The welcome discount is available to new subscribers, is valid on a first order only, is single use per customer, and cannot be combined with any other offer or promotional price unless expressly stated. Discount codes have no cash value and cannot be applied to orders already placed. DETARA may amend or withdraw a promotion at any time; this will not affect orders already confirmed.",
  },
  {
    number: "08",
    id: "intellectual-property",
    title: "Intellectual Property",
    body: "All content on the DETARA website, including images, text, logos, and designs, is the intellectual property of DETARA LTD. Reproduction or use without written permission is prohibited.",
  },
  {
    number: "09",
    id: "governing-law",
    title: "Governing Law",
    body: "These terms are governed by the laws of England and Wales. Any disputes shall be resolved in the courts of England and Wales.",
  },
  {
    number: "10",
    id: "contact",
    title: "Contact",
    body: (
      <>
        For questions regarding these terms, contact us at {MAIL_LINK} or through our{" "}
        <a
          href="https://www.detara.store/contact"
          target="_blank"
          rel="noopener noreferrer"
          className="border-b border-ink/40 text-ink transition-colors hover:border-ink"
        >
          Contact page
        </a>
        .
      </>
    ),
  },
];

export default function TermsAndConditionsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      lastUpdated="October 2026"
      intro="Please read these Terms and Conditions carefully before placing an order with DETARA LTD."
      sections={SECTIONS}
      crossLink={{ label: "Read Privacy Policy", href: "/privacy-policy" }}
    />
  );
}
