
import Navbar from "../components/layout/Navbar";
import Hero from "../sections/Hero";
import FeaturedProjects from "../sections/FeaturedProjects";
import About from "../sections/About";
import Expertise from "../sections/Expertise";
import Experience from "../sections/Experience";
import Collaborations from "../sections/Collaborations";
import Testimonials from "../sections/Testimonials";
import WorkingTogether from "../sections/WorkingTogether";
import Contact from "../sections/Contact";
import Footer from "../components/layout/Footer";
function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <FeaturedProjects />
        <About />
          <Expertise />
           <Experience />
             <Collaborations />
             <Testimonials />
             <WorkingTogether />
             <Contact />

      </main>
      <Footer />
    </>
  );
}

export default Home;
