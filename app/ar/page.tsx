import type { Metadata } from "next"
import { SiteHeaderAr } from "@/components/ar/site-header"
import { HeroSectionAr } from "@/components/ar/hero-section"
import { CountdownSectionAr } from "@/components/ar/countdown-section"
import { StorySectionAr } from "@/components/ar/story-section"
import { ScheduleSectionAr } from "@/components/ar/schedule-section"
import { VenueSectionAr } from "@/components/ar/venue-section"
import { GallerySectionAr } from "@/components/ar/gallery-section"
import { SiteFooterAr } from "@/components/ar/site-footer"

export const metadata: Metadata = {
  title: "جورج وجيسي — على وشك الزواج",
  description:
    "انضموا إلينا للاحتفال بزفاف جورج وجيسي في ١٣ آب ٢٠٢٦ في قصر روزوود.",
}

export default function PageAr() {
  return (
    <main dir="rtl" lang="ar" className="min-h-screen bg-background font-arabic">
      <SiteHeaderAr />
      <HeroSectionAr />
      <CountdownSectionAr />
      <StorySectionAr />
      <ScheduleSectionAr />
      <VenueSectionAr />
      <GallerySectionAr />
      <SiteFooterAr />
    </main>
  )
}
