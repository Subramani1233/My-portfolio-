import Rulers from "./components/Rulers";
import CursorTag from "./components/CursorTag";
import Toolbar from "./components/Toolbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import EducationAchievements from "./components/EducationAchievements";
import Contact from "./components/Contact";

export default function App() {
  return (
    <div className="canvas">
      <Rulers />
      <CursorTag />
      <Toolbar />
      <Hero />
      <About />
      <Experience />
      <Skills />
      <EducationAchievements />
      <Contact />
    </div>
  );
}
