import {
  Navigation,
  Hero,
  About,
  Skills,
  Projects,
  Experience,
  Contact,
  AnimatedBackground,
  ScrollToTop,
  Footer,
} from "./components";

import "./App.css";

function App() {
  return (
    <div className="bg-dark-bg text-white overflow-x-hidden">
      <AnimatedBackground />

      <Navigation />

      <main>
        <section id="home">
          <Hero />
        </section>

        <section id="about">
          <About />
        </section>

        <section id="skills">
          <Skills />
        </section>

        <section id="projects">
          <Projects />
        </section>

        <section id="experience">
          <Experience />
        </section>

        <section id="contact">
          <Contact />
        </section>
      </main>

      <Footer />
      <ScrollToTop />
    </div>
  );
}

export default App;
