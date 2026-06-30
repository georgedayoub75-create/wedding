const events = [
  {
    time: "٣:٣٠ مساءً",
    title: "وصول الضيوف",
    description: "تُقدَّم مشروبات الترحيب على شرفة الحديقة.",
  },
  {
    time: "٤:٠٠ مساءً",
    title: "مراسم الزفاف",
    description: "نتبادل عهودنا تحت قوس الورود.",
  },
  {
    time: "٥:٠٠ مساءً",
    title: "ساعة الكوكتيل",
    description: "مقبّلات وموسيقى وأحاديث على المروج.",
  },
  {
    time: "٦:٣٠ مساءً",
    title: "العشاء والكلمات",
    description: "عشاءٌ فاخر في القاعة الكبرى.",
  },
  {
    time: "٨:٣٠ مساءً",
    title: "الرقص",
    description: "احتفلوا معنا حتى وقتٍ متأخر من المساء.",
  },
]

export function ScheduleSectionAr() {
  return (
    <section id="schedule" className="bg-secondary py-24">
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center">
          <p className="font-arabic text-xs tracking-[0.2em] text-primary">
            اليوم
          </p>
          <h2 className="mt-4 font-arabic-heading text-4xl font-bold text-foreground sm:text-5xl">
            برنامج الحفل
          </h2>
        </div>

        <ol className="mt-16 space-y-0">
          {events.map((event, i) => (
            <li
              key={event.title}
              className="grid grid-cols-[6rem_1fr] gap-6 sm:grid-cols-[8rem_1fr] sm:gap-10"
            >
              <div className="text-left">
                <span className="font-arabic-heading text-lg font-bold text-primary sm:text-xl">
                  {event.time}
                </span>
              </div>
              <div className="relative border-r border-border pb-12 pr-6 sm:pr-10">
                <span className="absolute -right-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent" />
                {i === events.length - 1 && (
                  <span className="absolute -right-px bottom-0 h-12 w-px bg-secondary" />
                )}
                <h3 className="font-arabic-heading text-2xl font-bold text-foreground">
                  {event.title}
                </h3>
                <p className="mt-1 font-arabic leading-relaxed text-muted-foreground">
                  {event.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
