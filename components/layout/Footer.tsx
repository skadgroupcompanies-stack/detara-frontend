import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

const columns = {
  Shop: ["Rings", "Engagement Rings", "Diamond Stud Earrings", "Earrings", "Tennis Bracelets", "Bracelets", "Diamond Bands", "Diamond Pendants", "Necklaces", "Men's Jewellery", "Men's Cufflinks", "Custom Jewellery"],
  Diamonds: ["Natural Diamonds", "Lab-Grown Diamonds", "Diamond Education", "Diamond Guide", "Certification", "Our Standards"],
  Services: ["Custom Jewellery", "Concierge", "Shipping", "Returns", "Warranty", "Lifetime Service", "Jewellery Care", "FAQs"],
  Company: ["About DETARA", "Journal", "Contact", "Privacy Policy", "Terms & Conditions", "Cookie Policy"],
};

// change the extension here if your files are .png or .webp
const payments = [
  { name: "Mastercard", src: "/logos/mastercard.svg" },
  { name: "Visa", src: "/logos/visa.svg" },
  { name: "PayPal", src: "/logos/paypal.svg" },
  { name: "Apple Pay", src: "/logos/apple-pay.svg" },
  { name: "Klarna", src: "/logos/klarna.svg" },
];

const couriers = [
  { name: "DHL", src: "/logos/dhl.svg" },
  { name: "UPS", src: "/logos/ups.svg" },
  { name: "Brink's", src: "/logos/brinks.svg" },
  { name: "PostNord", src: "/logos/postnord.svg" },
];

const label = "text-[10px] uppercase tracking-[3.5px] text-muted";
const legal = ["Privacy Policy", "Terms & Conditions", "Cookie Policy"];

function Instagram() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" className="size-4" aria-hidden>
      <rect x="3.500" y="3.500" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.200" cy="6.800" r="0.600" fill="currentColor" />
    </svg>
  );
}

function Facebook() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden>
      <path d="M14 21v-8h2.800l.5-3.300H14V7.600c0-1 .5-1.700 1.800-1.700h1.600V3.100C17 3 16 2.900 15.100 2.900 12.700 2.900 10.900 4.400 10.900 7v2.700H8V13h2.900v8" />
    </svg>
  );
}

const socials = [
  { name: "Instagram", href: "https://www.instagram.com/detara.store/", Mark: Instagram },
  { name: "Facebook", href: "https://www.facebook.com/detara.store/", Mark: Facebook },
];

const contact = [
  { icon: <Icon name="mail" className="size-4 text-muted" />, text: "hello@detara.store" },
  { icon: <WhatsAppIcon className="size-4 text-muted" />, text: "WhatsApp: +44 20 4614 8575" },
  { icon: <Icon name="clock" className="size-4 text-muted" />, text: "Monday–Friday, 9:00 AM – 6:00 PM UK Time" },
];

function Partners({ title, items }: { title: string; items: { name: string; src: string }[] }) {
  return (
    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line/50 pt-6">
      <p className="text-[10px] uppercase tracking-[2.8px]">{title}</p>
      <ul className="flex flex-wrap gap-2.5">
        {items.map((item) => (
          <li key={item.name} className="relative h-10 w-[60px] overflow-hidden rounded-md border border-ink/10 bg-white">
            <div className="absolute inset-[7px]">
              <Image src={item.src} alt={item.name} fill sizes="60px" className="object-contain" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="px-4 py-14 md:px-8">
      <div className="mx-auto max-w-[1216px]">
        <div className="grid grid-cols-2 gap-12 pb-12 lg:grid-cols-5">
          <div className="col-span-2 space-y-4 pt-4 text-xs leading-5 lg:col-span-1">
            <p>Precision-crafted diamond jewellery.</p>
            <p>Natural and lab-grown diamonds, selected for brilliance and crafted with restraint.</p>
            <div className="space-y-2 text-[11px] leading-4">
              <p>
                DETARA LTD<br />Registered in England & Wales
              </p>
              <ul className="space-y-2">
                {contact.map(({ icon, text }) => (
                  <li key={text} className="flex items-start gap-2">
                    <span className="mt-px">{icon}</span>
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {Object.entries(columns).map(([title, links]) => (
            <div key={title}>
              <h3 className={label}>{title}</h3>
              <ul className="mt-3 space-y-2 text-sm leading-6">
                {links.map((link) => (
                  <li key={link}><Link href="#" className="hover:opacity-60">{link}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="grid gap-12 border-t border-line/50 pt-8 md:grid-cols-2">
          <div>
            <p className={label}>The DETARA Journal</p>
            <p className="mt-5 max-w-80 text-xs leading-5">Private access to new collections, diamond education and selected releases.</p>
            <form className="mt-3 flex">
              <input type="email" required aria-label="Email address" placeholder="EMAIL ADDRESS" className="min-w-0 flex-1 border-2 border-line/50 bg-transparent px-3 py-2 text-xs" />
              <button className="flex items-center gap-2 bg-ink px-4 text-[10px] tracking-[3.5px] text-cream">
                SUBSCRIBE <Icon name="arrowRight" className="size-3.5" />
              </button>
            </form>
            <p className="mt-3 text-[10px] text-muted">No spam. Unsubscribe anytime.</p>
          </div>

          <div>
            <p className={label}>Follow DETARA</p>
            <ul className="mt-5 space-y-3 text-sm">
              {socials.map(({ name, href, Mark }) => (
                <li key={name}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-3">
                    <span aria-hidden className="grid size-8 place-items-center border border-ink/15 transition-colors duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-cream">
                      <Mark />
                    </span>
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10">
          <Partners title="Secure Payment Methods" items={payments} />
          <Partners title="Courier Partners" items={couriers} />
        </div>

        <div className="mt-6 flex flex-col justify-between gap-4 border-t border-line/50 pt-6 text-[10px] leading-5 md:flex-row">
          <p>
            <span className="text-[11px] tracking-[0.55px]">© 2026 DETARA LTD · Registered in England & Wales · Company No. 17362491</span><br />
            Registered Office: Unit A, 82 James Carter Road, Mildenhall, United Kingdom, IP28 7DE<br />
            Our journey in the diamond and jewellery business began in 2020. DETARA was born in 2026.
          </p>
          <div className="flex gap-6 text-[11px] text-muted">
            {legal.map((item) => <Link key={item} href="#">{item}</Link>)}
          </div>
        </div>
      </div>
    </footer>
  );
}