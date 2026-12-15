export function Skeleton({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" className={`skeleton ${className}`} />;
}

export function HomeSkeleton() {
  return (
    <main aria-busy="true" aria-label="Loading homepage">
      {/* Hero */}
      <div className="relative h-[100svh] max-h-[960px] min-h-[560px] w-full bg-sand/70">
        <Skeleton className="h-full w-full" />
        <div className="absolute inset-x-0 bottom-12 flex flex-col items-center gap-4 px-4 sm:bottom-16 md:bottom-20">
          <Skeleton className="h-9 w-72 sm:h-12 sm:w-[460px]" />
          <Skeleton className="h-11 w-40 sm:h-12 sm:w-48" />
        </div>
      </div>

      {/* Trust bar */}
      <div className="flex items-center justify-center gap-6 bg-sand px-4 py-4 sm:py-5">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-4 w-28" />
        ))}
      </div>

      {/* Collections showcase */}
      <section className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 sm:py-16 lg:px-12">
        <div className="flex flex-col items-center gap-3">
          <Skeleton className="h-3 w-28" />
          <Skeleton className="h-10 w-64 sm:w-80" />
        </div>

        <div className="mt-6 flex justify-center gap-6 border-b border-line pb-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-4 w-16 sm:w-24" />
          ))}
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-[1.42fr_1fr]">
          <Skeleton className="aspect-[16/10] w-full rounded-[6px] lg:aspect-auto lg:min-h-[460px]" />
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="aspect-square w-full rounded-[6px]" />
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="mx-auto max-w-[1400px] px-4 py-10 sm:px-6 lg:px-12">
        <div className="mb-6 flex items-center justify-between">
          <Skeleton className="h-9 w-48" />
          <Skeleton className="h-5 w-24" />
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className={i === 2 ? "hidden sm:block" : ""}>
              <Skeleton className="aspect-[4/5] w-full rounded-[8px]" />
            </div>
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
