import { SiteHeader } from "@/components/site-header"
import { HeroSection } from "@/components/hero-section"
import { CountdownSection } from "@/components/countdown-section"
import { StorySection } from "@/components/story-section"
import { ScheduleSection } from "@/components/schedule-section"
import { VenueSection } from "@/components/venue-section"
import { GallerySection } from "@/components/gallery-section"
import { SiteFooter } from "@/components/site-footer"

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <HeroSection />
      <CountdownSection />
      <StorySection />
      <ScheduleSection />
      <VenueSection />
      <GallerySection />
      <SiteFooter />
    </main>
  )
}
