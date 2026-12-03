// src/app/page.tsx — home page sections, top to bottom
import { Hero } from "@/components/home/hero";
import { StatsBand } from "@/components/home/stats-band";
import { About } from "@/components/home/about";
import { WhyUs } from "@/components/home/why-us";
import { CoursesShowcase } from "@/components/home/courses-showcase";
import { Journey } from "@/components/home/journey";
import { Faq } from "@/components/home/faq";
import { CtaBand } from "@/components/cta-band";

export default function Home() {
  return (
    <>
      <Hero />
      <StatsBand />
      <About />
      <WhyUs />
      <CoursesShowcase />
      <Journey />
      <Faq />
      <CtaBand />
    </>
  );
}
