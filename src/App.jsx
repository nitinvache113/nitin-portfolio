import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import DashboardGallery from "./components/DashboardGallery";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import AIAssistant from "./components/AIAssistant";

function App() {
  return (
    <div className="bg-slate-950 text-white overflow-x-hidden min-h-screen">

      {/* Animated Background */}
      <div className="fixed inset-0 -z-10">

        <div
          className="
          absolute
          top-20
          left-20
          w-96
          h-96
          bg-cyan-500/10
          blur-[150px]
          rounded-full
          "
        ></div>

        <div
          className="
          absolute
          bottom-20
          right-20
          w-96
          h-96
          bg-purple-500/10
          blur-[150px]
          rounded-full
          "
        ></div>

      </div>

      {/* Navbar */}
      <Navbar />

      {/* Hero */}
      <Hero />




      {/* Stats */}
      <Stats />

      {/* About */}
      <About />

      {/* Skills */}
      <Skills />

      {/* Experience */}
      <Experience />

      {/* Projects */}
      <Projects />

      {/* Dashboard Screenshots */}
      <DashboardGallery />

      {/* Certifications */}
      <Certifications />

      {/* Contact */}
      <Contact />

      {/* Footer */}
      <Footer />
<AIAssistant />
    </div>
  );
}

export default App;