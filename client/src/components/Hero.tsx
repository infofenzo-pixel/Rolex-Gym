import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <header 
      className="relative h-screen bg-cover bg-center" 
      style={{ 
        backgroundImage: "linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1571902943202-507ec2618e8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')" 
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-black/70"></div>
      
      {/* Background animations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute h-96 w-96 rounded-full bg-primary/20 blur-3xl -top-20 -left-20 animate-pulse"></div>
        <div className="absolute h-96 w-96 rounded-full bg-primary/10 blur-3xl bottom-0 right-0 animate-pulse" style={{ animationDelay: '1.5s' }}></div>
      </div>
      
      {/* Matrix-like falling code effect */}
      <div className="absolute inset-0 overflow-hidden opacity-10">
        <div className="absolute inset-0 grid grid-cols-12">
          {Array.from({ length: 12 }).map((_, index) => (
            <div key={index} className="relative h-full">
              <div 
                className="absolute top-0 left-1/2 transform -translate-x-1/2 opacity-70 text-primary font-mono text-xs whitespace-nowrap"
                style={{ 
                  animation: `fallAnimation ${Math.random() * 8 + 12}s linear infinite`,
                  animationDelay: `${Math.random() * 5}s`
                }}
              >
                {Array.from({ length: 80 }).map((_, i) => (
                  <div key={i} style={{ animationDelay: `${i * 0.1}s` }}>
                    {String.fromCharCode(Math.floor(Math.random() * 26) + 65)}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="container mx-auto px-4 h-full pt-20 flex flex-col justify-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="max-w-3xl"
        >
          <div className="overflow-hidden">
            <motion.h1 
              className="text-6xl md:text-8xl font-extrabold font-montserrat text-white leading-tight mb-4"
            >
              <motion.span 
                className="block text-shadow-lg"
                initial={{ opacity: 0, x: -100 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ 
                  duration: 0.8, 
                  delay: 0.5,
                  type: "spring",
                  stiffness: 100
                }}
              >
                TRANSFORM
              </motion.span>
              <motion.span 
                className="text-primary glow" 
                style={{ textShadow: "0 0 10px rgba(0,0,0,0.8), 0 0 20px rgba(0,0,0,0.6)" }}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ 
                  duration: 0.8, 
                  delay: 0.8,
                  type: "spring",
                  stiffness: 100
                }}
              >
                YOUR BODY
              </motion.span>
              <motion.span 
                className="block text-shadow-lg"
                initial={{ opacity: 0, x: -100 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ 
                  duration: 0.8, 
                  delay: 1.1,
                  type: "spring",
                  stiffness: 100
                }}
              >
                ELEVATE YOUR LIFE
              </motion.span>
            </motion.h1>
          </div>
          
          <motion.p 
            className="text-xl md:text-2xl text-white mb-8 max-w-xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.4 }}
          >
            Vellore's premier fitness destination with cutting-edge equipment and expert trainers ready to help you achieve your fitness goals.
          </motion.p>
          
          <motion.div 
            className="flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            <div className="relative">
              <Button 
                asChild
                size="lg"
                className="neon-btn bg-primary hover:bg-opacity-90 text-white font-bold rounded-full text-lg shadow-lg"
              >
                <a href="#pricing">
                  <span></span>
                  <span></span>
                  <span></span>
                  <span></span>
                  START YOUR JOURNEY
                </a>
              </Button>
            </div>
            
            <Button 
              asChild
              size="lg"
              variant="outline"
              className="bg-transparent border-2 border-white hover:border-primary hover:text-primary transition-all text-white font-bold rounded-full text-lg"
            >
              <a href="#facilities">EXPLORE FACILITIES</a>
            </Button>
          </motion.div>
        </motion.div>
        
        <motion.div 
          className="absolute bottom-10 left-0 right-0 flex justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.5 }}
        >
          <a 
            href="#about" 
            className="text-white animate-bounce inline-block"
            aria-label="Scroll down to about section"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </a>
        </motion.div>
      </div>
      
      {/* Cyber grid lines effect */}
      <div className="absolute inset-0 z-5 opacity-10 pointer-events-none" style={{ backgroundImage: "linear-gradient(rgba(70, 130, 255, 0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(70, 130, 255, 0.2) 1px, transparent 1px)", backgroundSize: "40px 40px" }}></div>
      
      {/* Diagonal lines effect */}
      <div className="absolute bottom-0 left-0 right-0 h-20 z-10 opacity-20">
        <svg viewBox="0 0 1440 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <path d="M0 20L1440 100M0 40L1440 80M0 60L1440 60M0 80L1440 40M0 100L1440 20" stroke="white" strokeWidth="0.5" />
        </svg>
      </div>
    </header>
  );
};

export default Hero;
