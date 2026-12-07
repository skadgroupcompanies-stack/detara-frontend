import Image from "next/image";
import { categories } from "@/data/home";
import ArrowLink from "@/components/ui/ArrowLink";

export default function CategoryGrid() {
  return (
    <section className="grid gap-5 border-t-2 border-line px-2.5 py-[25px] sm:grid-cols-2 lg:grid-cols-3">
      {categories.map((c) => (
        <article
          key={c.title}
          id={c.title.toLowerCase().replace(/\s+/g, "-")}
          className="group relative flex aspect-[460/613] flex-col overflow-hidden rounded-[10px] border-2 border-line transition-colors duration-300 hover:border-ink/40"
        >
          {/* image stays in place and zooms slightly on hover */}
          <div className="relative aspect-square w-full overflow-hidden">
            <Image
              src={c.image}
              alt={c.title}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover mix-blend-multiply transition-transform duration-500 ease-out pointer-fine:group-hover:scale-110"
            />
          </div>

          {/* title sits centred in the space below; on hover it moves up to make room for the button */}
          <div className="flex flex-1 flex-col items-center justify-center">
            <h3 className="mx-auto max-w-[260px] text-center font-serif text-3xl uppercase leading-none tracking-[1.6px] transition-transform duration-300 pointer-fine:group-focus-within:-translate-y-[52px] pointer-fine:group-hover:-translate-y-[52px] xl:text-[40px]">
              {c.title}
            </h3>

            {/* mouse devices: appears on hover. Touch screens: always visible under the title */}
            <ArrowLink className="mb-4 mr-5 mt-3 self-end text-xl transition-opacity duration-300 xl:text-2xl pointer-fine:absolute pointer-fine:bottom-4 pointer-fine:right-5 pointer-fine:m-0 pointer-fine:opacity-0 pointer-fine:group-focus-within:opacity-100 pointer-fine:group-hover:opacity-100">
              Explore All
            </ArrowLink>
          </div>
        </article>
      ))}
    </section>
  );
}