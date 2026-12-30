import Hero from "./components/Hero";
import AboutMe from "./components/AboutMe";
import InspirationAndMusic from "./components/InspirationAndMusic";
import SkillsMatrix from "./components/SkillsMatrix";
import ExperienceTimeline from "./components/ExperienceTimeline";
import FeaturedProjects from "./components/FeaturedProjects";
import AchievementsEducation from "./components/AchievementsEducation";
import Footer from "./components/Footer";
import ScrollProgress from "./components/ScrollProgress";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <div className="flex flex-col space-y-8 sm:space-y-12">
        {/* 1. Hero Section */}
        <Hero />

        {/* 2. About Me */}
        <AboutMe />

        {/* Mindset & Coding Playlist */}
        <InspirationAndMusic />

        {/* 3. Skills Matrix */}
        <SkillsMatrix />

        {/* 4. Career / My Experience */}
        <ExperienceTimeline />

        {/* 5. My Work / Featured Projects */}
        <FeaturedProjects />

        {/* 6. Credentials / My Certificates */}
        <AchievementsEducation />

        {/* 7. Contact / Let's Connect */}
        <Footer />
      </div>
    </>
  );
}
