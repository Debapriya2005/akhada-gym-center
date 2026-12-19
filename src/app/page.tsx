import { Hero } from "@/components/sections/Hero";
import { OfferBanner } from "@/components/sections/OfferBanner";
import { Stats } from "@/components/sections/Stats";
import { Marquee } from "@/components/sections/Marquee";
import { Programs } from "@/components/sections/Programs";
import { Plans } from "@/components/sections/Plans";
import { TransformationsCarousel } from "@/components/sections/Transformations";
import { BMICalculator } from "@/components/sections/BMICalculator";
import { TimetableTabs } from "@/components/sections/Timetable";
import { Trainers } from "@/components/sections/Trainers";
import { Facilities } from "@/components/sections/Facilities";
import { Reviews } from "@/components/sections/Reviews";
import { Gallery } from "@/components/sections/Gallery";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <OfferBanner />
      <Stats />
      <Marquee />
      <Programs />
      <Plans />
      <TransformationsCarousel />
      <BMICalculator />
      <TimetableTabs />
      <Trainers />
      <Facilities />
      <Reviews />
      <Gallery />
      <FinalCTA />
      <Contact />
    </>
  );
}
