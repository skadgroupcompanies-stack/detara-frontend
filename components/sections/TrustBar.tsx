import Link from "next/link";
import Icon, { type IconName } from "@/components/ui/Icon";

const items: {
  icon: IconName;
  shortTitle: string;
  title: string;
  subtitle: string;
  href: string;
}[] = [
  {
    icon: "diamond",
    shortTitle: "Certified",
    title: "Certified diamonds",
    subtitle: "IGI / GIA grading",
    href: "/about",
  },
  {
    icon: "truck",
    shortTitle: "Insured",
    title: "Insured delivery",
    subtitle: "Delivery options",
    href: "/contact",
  },
  {
    icon: "lock",
    shortTitle: "Secure",
    title: "Secure payment",
    subtitle: "Protected checkout",
    href: "/terms-and-conditions",
  },
  {
    icon: "returns",
    shortTitle: "Returns",
    title: "Care & returns",
    subtitle: "View returns policy",
    href: "/contact",
  },
  {
    icon: "concierge",
    shortTitle: "Concierge",
    title: "Personal concierge",
    subtitle: "Private assistance",
    href: "/contact",
  },
];

export default function TrustBar() {
  return (
    <div className="border-b border-line bg-soft">
      <ul className="mx-auto grid max-w-[1640px] grid-cols-5 gap-1.5 px-3 py-3.5 sm:gap-4 sm:px-8 lg:gap-6 lg:px-12 lg:py-5 2xl:px-16">
        {items.map((item) => (
          <li key={item.title}>
            <Link
              href={item.href}
              className="group flex flex-col items-center justify-center gap-1.5 text-center lg:flex-row lg:gap-3.5 lg:text-left"
            >
              <span className="flex size-7 shrink-0 items-center justify-center sm:size-8 lg:size-9">
                <Icon
                  name={item.icon}
                  className="size-6 text-ink transition-colors group-hover:text-muted lg:size-8"
                />
              </span>
              <div className="min-w-0 leading-tight">
                <p className="text-[10px] font-medium text-ink transition-colors group-hover:text-muted sm:text-[11px] lg:hidden">
                  {item.shortTitle}
                </p>
                <p className="hidden text-xs font-medium text-ink transition-colors group-hover:text-muted lg:block">
                  {item.title}
                </p>
                <p className="mt-1 hidden text-[11px] text-muted lg:block">
                  {item.subtitle}
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
