import Hero from "./component/HHero";
import Contact from "./component/Contact";
import Project from "./component/Projects";
import Abouts from "./component/About";
import Skills from "./component/Skill";

export default function Home() {
  return (
    <>
      <div>
        <Hero />
        <Abouts />
        <Skills />
        <Project />
        <Contact />
      </div>
    </>
  );
}
