import Link from "next/link";
import Icon from "@/components/ui/Icon";

export default function ArrowLink({
  href = "#",
  children,
  className = "",
}: {
  href?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link href={href} className={`group inline-flex items-center gap-2.5 whitespace-nowrap border-b border-forest pb-1 font-serif font-semibold uppercase ${className}`}>
      {children}
      <Icon name="arrowRight" className="size-[0.8em] transition-transform group-hover:translate-x-1" />
    </Link>
  );
}