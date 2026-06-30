export function VenueSectionAr() {
  const address = "Rosewood Estate, 1200 Vineyard Lane, Napa, CA 94558"
  const mapsQuery = encodeURIComponent(address)

  return (
    <section id="venue" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <p className="font-arabic text-xs tracking-[0.2em] text-primary">
            أين
          </p>
          <h2 className="mt-4 font-arabic-heading text-4xl font-bold text-foreground sm:text-5xl">
            المكان
          </h2>
        </div>

        <div className="mt-16 grid gap-10 md:grid-cols-2 md:items-stretch">
          <div className="flex flex-col justify-center">
            <h3 className="font-arabic-heading text-3xl font-bold text-foreground">
              قصر روزوود
            </h3>
            <p className="mt-4 font-arabic leading-relaxed text-muted-foreground">
              ١٢٠٠ شارع فينيارد
              <br />
              نابا، كاليفورنيا ٩٤٥٥٨
            </p>

            <div className="mt-8 space-y-4 border-t border-border pt-8">
              <div>
                <p className="font-arabic text-xs tracking-[0.15em] text-primary">
                  مواقف السيارات
                </p>
                <p className="mt-1 font-arabic text-muted-foreground">
                  خدمة صفّ السيارات المجانية متوفرة عند البوابة الرئيسية.
                </p>
              </div>
              <div>
                <p className="font-arabic text-xs tracking-[0.15em] text-primary">
                  الإقامة
                </p>
                <p className="mt-1 font-arabic text-muted-foreground">
                  حجزنا مجموعة من الغرف في فندق فينيارد إن، على مسافة قصيرة من
                  القصر.
                </p>
              </div>
            </div>

            <a
              href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-block self-start border border-foreground/30 px-8 py-3 font-arabic text-xs tracking-[0.15em] text-foreground transition-colors hover:bg-foreground hover:text-card"
            >
              احصل على الاتجاهات
            </a>
          </div>

          <div className="overflow-hidden rounded-sm border border-border">
            <iframe
              title="خريطة إلى قصر روزوود"
              src={`https://maps.google.com/maps?q=${mapsQuery}&output=embed`}
              className="h-80 w-full md:h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
