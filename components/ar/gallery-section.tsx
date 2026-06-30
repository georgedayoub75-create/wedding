const photos = [
  { src: "/images/gallery-3.png", alt: "جورج وجيسي يضحكان عند الغروب", tall: true },
  { src: "/images/gallery-2.png", alt: "باقة زفاف من الزهور البيضاء والوردية", tall: false },
  { src: "/images/gallery-4.png", alt: "طاولة استقبال أنيقة", tall: false },
  { src: "/images/gallery-5.png", alt: "أول رقصة للعروسين", tall: true },
  { src: "/images/gallery-6.png", alt: "العروسان يطلان على منظر خلاب", tall: false },
  { src: "/images/hero.png", alt: "جورج وجيسي في حديقة مشمسة", tall: false },
]

export function GallerySectionAr() {
  return (
    <section id="gallery" className="bg-secondary py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <p className="font-arabic text-xs tracking-[0.2em] text-primary">
            لحظات
          </p>
          <h2 className="mt-4 font-arabic-heading text-4xl font-bold text-foreground sm:text-5xl">
            معرض الصور
          </h2>
        </div>

        <div className="mt-16 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {photos.map((photo) => (
            <div key={photo.src} className="mb-4 break-inside-avoid">
              <img
                src={photo.src || "/placeholder.svg"}
                alt={photo.alt}
                className={`w-full rounded-sm object-cover transition-transform duration-500 hover:scale-[1.02] ${
                  photo.tall ? "aspect-[3/4]" : "aspect-[4/3]"
                }`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
