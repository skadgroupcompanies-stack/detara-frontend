export function Skeleton({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" className={`skeleton ${className}`} />;
}

export function HomeSkeleton() {
  return (
    <main aria-busy="true" aria-label="Loading homepage" className="bg-cream pt-[57px] lg:pt-[106px]">
      {/* Full-width Hero */}
      <div className="relative h-[calc(100svh-57px)] max-h-[840px] min-h-[520px] w-full bg-dark lg:h-[calc(100svh-106px)]">
        <Skeleton className="h-full w-full opacity-20" />
      </div>

      {/* Trust bar */}
      <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-4 border-b border-line px-4 py-5 sm:grid-cols-5 sm:px-8 lg:px-12">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="mx-auto h-7 w-28" />
        ))}
      </div>

      {/* Category strip */}
      <section className="mx-auto max-w-[1400px] px-4 py-12 sm:px-8 lg:px-12">
        <Skeleton className="h-8 w-64" />
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="aspect-[4/3] w-full" />
          ))}
        </div>
      </section>

      {/* The jewellery edit */}
      <section className="mx-auto max-w-[1400px] px-4 pb-12 sm:px-8 lg:px-12">
        <Skeleton className="h-8 w-48" />
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="aspect-square w-full" />
          ))}
        </div>
      </section>
    </main>
  );
}

export function CatalogSkeleton() {
  return (
    <main aria-busy="true" aria-label="Loading collection" className="bg-cream pt-20 sm:pt-24 lg:pt-44">
      <div className="mx-auto max-w-[1400px] px-4 pb-16 sm:px-8 lg:px-12">
        {/* Breadcrumb */}
        <Skeleton className="mt-4 h-3.5 w-40" />

        {/* Centered category header */}
        <div className="mx-auto mt-6 flex max-w-2xl flex-col items-center gap-3 sm:mt-8">
          <Skeleton className="h-10 w-52 sm:h-12 sm:w-72" />
          <Skeleton className="h-4 w-72 sm:w-96" />
        </div>

        {/* Subcategory strip */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-6">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="aspect-[16/10] w-full" />
          ))}
        </div>

        {/* Filter & Sort bar */}
        <div className="mt-10 flex items-center justify-between border-b border-line pb-4">
          <Skeleton className="h-9 w-28" />
          <Skeleton className="h-9 w-44" />
        </div>

        {/* Product grid */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="space-y-3 rounded-[6px] border border-line/60 bg-cream p-3 sm:p-5">
              <Skeleton className="aspect-square w-full" />
              <div className="flex justify-center gap-2">
                {Array.from({ length: 4 }).map((__, s) => (
                  <Skeleton key={s} className="size-4 rounded-full" />
                ))}
              </div>
              <Skeleton className="mx-auto h-4 w-3/4" />
              <Skeleton className="mx-auto h-4 w-20" />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

export function ProductDetailSkeleton() {
  return (
    <main aria-busy="true" aria-label="Loading product" className="bg-cream pt-20 sm:pt-24 lg:pt-44">
      <div className="mx-auto max-w-[1400px] px-4 pb-16 sm:px-8 lg:px-12">
        <Skeleton className="mt-4 h-3.5 w-56" />

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[1.24fr_0.96fr] lg:gap-12">
          {/* Left 2x2 gallery */}
          <div>
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="aspect-square w-full" />
              ))}
            </div>
            <Skeleton className="mt-8 h-24 w-full" />
          </div>

          {/* Right configurator */}
          <div className="space-y-5">
            <Skeleton className="h-3.5 w-24" />
            <Skeleton className="h-10 w-4/5" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />

            <div className="grid grid-cols-3 gap-2 pt-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="h-10 w-full" />
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="h-10 w-full" />
              ))}
            </div>

            <Skeleton className="h-12 w-full" />
            <div className="grid grid-cols-2 gap-2.5">
              <Skeleton className="h-11 w-full" />
              <Skeleton className="h-11 w-full" />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export function EditorialPageSkeleton() {
  return (
    <main aria-busy="true" aria-label="Loading page" className="bg-cream pt-20 sm:pt-24 lg:pt-44">
      <div className="mx-auto max-w-[1400px] px-4 pb-16 sm:px-8 lg:px-12">
        <Skeleton className="mt-4 h-3.5 w-36" />

        <div className="mx-auto mt-6 flex max-w-2xl flex-col items-center gap-3 sm:mt-10">
          <Skeleton className="h-3.5 w-28" />
          <Skeleton className="h-10 w-64 sm:h-12 sm:w-96" />
          <Skeleton className="h-4 w-80 sm:w-[460px]" />
        </div>

        <div className="mx-auto mt-12 max-w-[1260px] space-y-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="border border-line bg-white p-6 sm:p-8">
              <Skeleton className="h-5 w-48" />
              <Skeleton className="mt-3 h-4 w-full" />
              <Skeleton className="mt-2 h-4 w-5/6" />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
