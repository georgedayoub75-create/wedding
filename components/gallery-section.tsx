const photos = [
  { src: "/images/gallery-3.png", alt: "Olivia and James laughing at sunset", tall: true },
  { src: "/images/gallery-2.png", alt: "Wedding bouquet of white and blush flowers", tall: false },
  { src: "/images/gallery-4.png", alt: "Elegant reception table setting", tall: false },
  { src: "/images/gallery-5.png", alt: "The couple's first dance", tall: true },
  { src: "/images/gallery-6.png", alt: "The couple looking over a scenic landscape", tall: false },
  { src: "/images/hero.png", alt: "Olivia and James in a sunlit garden", tall: false },
]

export function GallerySection() {
  return (
    <section id="gallery" className="bg-secondary py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-primary">
            Moments
          </p>
          <h2 className="mt-4 font-heading text-4xl font-light text-foreground sm:text-5xl">
            Our Gallery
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
