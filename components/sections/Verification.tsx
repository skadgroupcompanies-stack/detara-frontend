import Link from "next/link";
import Icon, { type IconName } from "@/components/ui/Icon";
import SkeletonImage from "@/components/ui/SkeletonImage";

const guideLinks: { label: string; href: string; icon: IconName }[] = [
  { label: "Natural or lab-grown?", href: "/journal", icon: "diamond" },
  { label: "Cut, colour, clarity & carat", href: "/journal", icon: "fourCs" },
];

const reports = [
  { label: "Verify IGI report", href: "https://www.igi.org/verify-your-report/" },
  { label: "Verify GIA report", href: "https://www.gia.edu/report-check-landing" },
] as const;

export default function Verification() {
  return (
    <section className="mx-auto max-w-[1640px] px-4 py-12 sm:px-8 sm:py-16 lg:px-12 2xl:px-16">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14">
        <div className="relative aspect-[5/4] w-full overflow-hidden bg-sand/40">
          <SkeletonImage
            src="/images/diamond-light.png"
            alt="Round brilliant diamond catching natural light"
            fill
            sizes="(min-width: 1024px) 44vw, 96vw"
            className="object-cover"
          />
        </div>

        <div>
          <p className="text-[10px] uppercase tracking-[2.4px] text-muted">The Diamond Guide</p>
          <h2 className="mt-2 font-serif text-3xl font-normal text-ink sm:text-4xl lg:text-[40px]">
            Reading the light
          </h2>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">
            Understand what gives a diamond its brilliance. Compare diamond origins, learn the four
            Cs, and verify your grading report.
          </p>

          <div className="mt-6 divide-y divide-line border-y border-line">
            {guideLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="group flex items-center justify-between py-4 text-sm text-ink transition-colors hover:text-muted"
              >
                <span className="flex items-center gap-3 leading-none">
                  <span className="flex size-6 shrink-0 items-center justify-center">
                    <Icon name={item.icon} className="size-5 text-ink" />
                  </span>
                  <span>{item.label}</span>
                </span>
                <Icon
                  name="arrowRight"
                  className="size-4 text-muted transition-transform duration-200 group-hover:translate-x-1 group-hover:text-ink"
                />
              </Link>
            ))}

            <div className="py-4">
              <div className="flex items-center justify-between text-sm text-ink">
                <span className="flex items-center gap-3 leading-none">
                  <span className="flex size-6 shrink-0 items-center justify-center">
                    <Icon name="shield" className="size-5 text-ink" />
                  </span>
                  <span>Independent diamond verification</span>
                </span>
                <Icon name="arrowRight" className="size-4 text-muted" />
              </div>
              <div className="mt-3 grid grid-cols-1 gap-2.5 min-[400px]:grid-cols-2 sm:flex sm:flex-wrap sm:gap-3">
                {reports.map((report) => (
                  <a
                    key={report.label}
                    href={report.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center justify-center gap-2 border border-line bg-white px-5 text-xs text-ink transition-colors hover:border-ink sm:min-w-[168px]"
                  >
                    <span>{report.label}</span>
                    <Icon name="external" className="size-3.5 text-muted" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
