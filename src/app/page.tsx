import Hero from "@/components/Hero";
import Industries from "@/components/Industries";
import Contact from "@/components/Contact";
import QualTabs from "@/components/QualTabs";
import { Accreditations, HomeServices, IndustrySolutionsBand, TrainingAreas, WhyChoose } from "@/components/HomeSections";
import { DigitalSafety, FeaturedCourses, Resources } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Hero />
      <TrainingAreas />
      <section id="qualifications" className="bg-mist">
        <div className="wrap py-16 md:py-20">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-x-14 gap-y-3">
            <div>
              <p className="eyebrow text-blue-dark">Professional qualifications</p>
              <h2 className="h2">From Award to Masters</h2>
            </div>
            <p className="m-0 text-[16px] text-muted">Four levels in three areas. Choose an area to see its path.</p>
          </div>
          <QualTabs />
        </div>
      </section>
      <HomeServices />
      <IndustrySolutionsBand />
      <FeaturedCourses />
      <WhyChoose />
      <DigitalSafety />
      <Accreditations />
      <Industries />
      <Resources />
      <Contact />
    </>
  );
}
