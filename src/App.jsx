import Navbar from "./components/Navbar";
import ParticlesBackground from "./components/ParticlesBlackground";
import CustomCursor from "./components/CustomCursor";
import About from "./sections/About";
import Contact from "./sections/Contact";
import Experience from "./sections/Experience";
import Footer from "./sections/Footer";
import Home from "./sections/Home";
import Project from "./sections/Project";
import Skill from "./sections/Skill";
import Testimonials from "./sections/Testimonials";

export default function App() {
  return(
    <div className="relative gradient-bg text-white">
      <CustomCursor/>
      <ParticlesBackground/>
       
    <Navbar/>
    <Home/>
    <About/>
    <Skill/>
    <Project/>
    <Experience/>
    <Testimonials/>
    <Contact/>
    <Footer/>

    </div>
  )
}