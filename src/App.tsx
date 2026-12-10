import MainLayout from "./layouts/MainLayout";
import Reveal from "./components/Reveal";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Experience from "./sections/Experience";
import Resume from "./sections/Resume";
import Contact from "./sections/Contact";

function App() {
  return (
    <MainLayout>
      <main>
        <Hero />

        <Reveal>
          <About />
        </Reveal>

        <Reveal>
          <Skills />
        </Reveal>

        <Reveal>
          <Projects />
        </Reveal>

        <Reveal>
          <Experience />
        </Reveal>

        <Reveal>
          <Resume />
        </Reveal>

        <Reveal>
          <Contact />
        </Reveal>

       
      </main>
    </MainLayout>
  );
}

export default App;
