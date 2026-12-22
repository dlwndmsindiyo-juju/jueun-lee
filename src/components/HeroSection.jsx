import HeroCarousel from "./HeroCarousel";
import HeroProfile from "./HeroProfile";
import Education from "./Education";
import Skills from "./Skills";
import SectionHead from "./SectionHead";
import "./Profile.css";

export default function HeroSection() {
  return (
    <HeroCarousel>
      <section className="profile-section" id="profile" aria-labelledby="profile-title">
        <SectionHead id="profile-title" title="About" />
        <HeroProfile />
        <Education />
        <Skills />
      </section>
    </HeroCarousel>
  );
}
