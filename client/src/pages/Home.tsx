import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Quote from "@/components/Quote";
import About from "@/components/About";
import Benefits from "@/components/Benefits";
import Facilities from "@/components/Facilities";
import Gallery from "@/components/Gallery";
import Trainers from "@/components/Trainers";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import BackToTop from "@/components/ui/BackToTop";
import { Helmet } from "react-helmet";
import { useEffect } from "react";
import { enableSmoothScroll } from "@/utils/smoothScroll";

const Home = () => {
  useEffect(() => {
    enableSmoothScroll();
  }, []);

  return (
    <>
      <Helmet>
        <title>ROLEX FITNESS STUDIO - The Ultimate Fitness Experience in Vellore</title>
        <meta name="description" content="ROLEX FITNESS STUDIO in Vellore offers state-of-the-art fitness facilities, expert trainers, and flexible membership plans. Transform your body and elevate your life with us." />
        <meta property="og:title" content="ROLEX FITNESS STUDIO - The Ultimate Fitness Experience in Vellore" />
        <meta property="og:description" content="Vellore's premier fitness destination with cutting-edge equipment and expert trainers ready to help you achieve your fitness goals." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://bfitgym.in" />
        <meta property="og:image" content="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080" />
      </Helmet>
      <Navbar />
      <Hero />
      <Quote />
      <About />
      <Benefits />
      <Facilities />
      <Gallery />
      <div 
        className="py-20 text-center bg-black"
        style={{
          backgroundImage: "linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('https://images.unsplash.com/photo-1534258936925-c58bed479fcb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed"
        }}
      >
        <div className="container mx-auto px-4">
          <h2 className="font-bebas text-5xl md:text-7xl text-white mb-6 leading-tight">
            "THE ONLY BAD WORKOUT<br/>IS THE ONE THAT DIDN'T HAPPEN"
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto"></div>
        </div>
      </div>
      <Trainers />
      <Pricing />
      <Testimonials />
      <section 
        className="py-20 text-center"
        style={{
          backgroundImage: "linear-gradient(rgba(0,0,0,0.8), rgba(0,0,0,0.8)), url('https://images.unsplash.com/photo-1584380931214-dbb5b72e7fd0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed"
        }}
      >
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold font-montserrat mb-6 text-white leading-tight">
            START YOUR TRANSFORMATION<br/><span className="text-primary">TODAY</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Don't wait for the perfect time - take the first step toward a healthier, stronger you right now.
          </p>
          <a 
            href="#contact" 
            className="px-10 py-4 bg-primary hover:bg-opacity-90 transition-all text-white font-bold rounded-full text-lg inline-block shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            JOIN ROLEX FITNESS STUDIO NOW
          </a>
        </div>
      </section>
      <Contact />
      <Footer />
      <BackToTop />
    </>
  );
};

export default Home;
