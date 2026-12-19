import Hero from "@/components/Hero";
import LearningPathway from "@/components/LearningPathway";
import Industries from "@/components/Industries";
import Contact from "@/components/Contact";
import { About, ChoosePath, FeaturedCourses, Resources, Services, Skills } from "@/components/Sections";

export default function Home() {
  return (
    <>
        <Hero />
        <ChoosePath />
        <About />
        <LearningPathway />
        <FeaturedCourses />
        <Services />
        <Industries />
        <Skills />
        <Resources />
        <Contact />
    </>
  );
}
