export function StorySectionAr() {
  return (
    <section id="story" className="py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2 md:gap-16">
        <div className="relative">
          <img
            src="/images/gallery-1.png"
            alt="جورج وجيسي معاً"
            className="aspect-[4/5] w-full rounded-sm object-cover"
          />
          <div className="absolute -bottom-4 -left-4 -z-10 hidden h-full w-full rounded-sm border border-accent md:block" />
        </div>

        <div>
          <p className="font-arabic text-xs tracking-[0.2em] text-primary">
            قصتنا
          </p>
          <h2 className="mt-4 font-arabic-heading text-4xl font-bold leading-tight text-foreground text-balance sm:text-5xl">
            حبٌّ يستحق الاحتفال
          </h2>
          <p className="mt-6 font-arabic leading-relaxed text-muted-foreground">
            ما بدأ كلقاءٍ عابر في مقهى صغير تحوّل إلى حبٍّ لم يتوقعه أيٌّ منا. ستّ
            سنوات، ومغامراتٌ لا تُحصى، وسؤالٌ واحدٌ ملحّ، وها نحن اليوم هنا.
          </p>
          <p className="mt-4 font-arabic leading-relaxed text-muted-foreground">
            يشرّفنا أن تكونوا معنا ونحن نبدأ هذا الفصل الجديد، محاطين بأحبّ الناس
            إلى قلوبنا.
          </p>
          <p className="mt-8 font-arabic-heading text-3xl font-bold text-foreground">
            جورج &amp; جيسي
          </p>
        </div>
      </div>
    </section>
  )
}
