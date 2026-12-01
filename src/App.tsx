import {AchievementSection} from './components/AchievementSection';
import {ContactSection} from './components/ContactSection';
import {ExperienceSection} from './components/ExperienceSection';
import {ExpertiseSection} from './components/ExpertiseSection';
import {Footer} from './components/Footer';
import {HeroSection} from './components/HeroSection';
import {Navbar} from './components/Navbar';

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#FFFDFD] text-[#23171C]">
      <Navbar />
      <main>
        <HeroSection />
        <ExpertiseSection />
        <AchievementSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
