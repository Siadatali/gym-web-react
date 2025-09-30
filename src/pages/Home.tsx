import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Classes from "@/components/Classes";
import Pricing from "@/components/Pricing";
import Schedule from "@/components/Schedule";
import Gallery from "@/components/Gallery";
import Blog from "@/components/Blog";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Home = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Classes />
      <Pricing />
      <Schedule />
      <Gallery />
      <Blog />
      <Contact />
      <Footer />
    </div>
  );
};

export default Home;
