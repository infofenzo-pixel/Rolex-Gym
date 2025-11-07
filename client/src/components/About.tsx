import { motion } from "framer-motion";
import { STATS } from "@/lib/constants";
import CountUp from "@/components/ui/CountUp";
import useIntersectionObserver from "@/hooks/useIntersectionObserver";
import { useRef } from "react";
import aboutImage2 from "@/assets/about-image2.png";
import aboutImage3 from "@/assets/about-image3.png";

const About = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useIntersectionObserver(sectionRef, { threshold: 0.3 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };
  
  // Image hover animation
  const imageHoverVariants = {
    hover: {
      scale: 1.05,
      transition: { duration: 0.3 }
    }
  }

  return (
    <section 
      id="about" 
      ref={sectionRef} 
      className="py-20 bg-black relative"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg width="100%" height="100%" className="absolute inset-0">
          <pattern id="diagonalHatch" width="10" height="10" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
            <line x1="0" y1="0" x2="0" y2="10" style={{ stroke: '#ff0000', strokeWidth: 1 }} />
          </pattern>
          <rect width="100%" height="100%" fill="url(#diagonalHatch)" />
        </svg>
      </div>
      
      {/* Background glowing accent */}
      <div className="absolute -top-40 -left-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          className="text-center mb-16 reveal fade-bottom"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold font-montserrat mb-4 uppercase">
            <span className="text-primary glow">About</span> ROLEX FITNESS STUDIO
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto"></div>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <motion.div 
            className="space-y-6 reveal fade-right"
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-3xl font-bold text-white relative inline-block">
              Your Ultimate Fitness Destination
              <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-primary"></span>
            </h3>
            <p className="text-gray-300 text-lg leading-relaxed">
              At ROLEX FITNESS STUDIO, we're more than just a fitness center - we're a community dedicated to helping you transform your life through fitness. Located in the heart of Vellore, our state-of-the-art facility offers everything you need to achieve your health and fitness goals.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              Founded with a passion for fitness and wellness, ROLEX FITNESS STUDIO has quickly become Vellore's premier fitness destination, known for our expert trainers, cutting-edge equipment, and motivating atmosphere.
            </p>
            
            <motion.div 
              className="grid grid-cols-2 gap-6 mt-8"
              variants={containerVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
            >
              {STATS.map((stat) => (
                <motion.div 
                  key={stat.id} 
                  className="text-center bg-black/30 p-4 rounded-lg border border-gray-800 hover:border-primary transition-colors duration-300"
                  variants={itemVariants}
                  whileHover={{ 
                    y: -5,
                    boxShadow: "0 10px 25px -5px rgba(255, 0, 0, 0.1), 0 10px 10px -5px rgba(255, 0, 0, 0.04)"
                  }}
                >
                  <div className="text-primary text-5xl font-bold mb-2 glow">
                    <CountUp end={stat.value} duration={2} triggerOnce={false} shouldStart={isInView} />
                  </div>
                  <p className="text-white text-sm uppercase font-montserrat tracking-wider">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
          
          <motion.div 
            className="grid grid-cols-2 gap-4 reveal fade-left"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <motion.div 
              className="overflow-hidden rounded-lg h-64 shadow-lg shadow-black/50 border-2 border-gray-800"
              whileHover="hover"
            >
              <motion.img 
                className="w-full h-full object-cover" 
                src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800" 
                alt="Modern gym equipment" 
                variants={imageHoverVariants}
              />
            </motion.div>
            <motion.div 
              className="overflow-hidden rounded-lg h-64 mt-8 shadow-lg shadow-black/50 border-2 border-gray-800"
              whileHover="hover"
            >
              <motion.img 
                className="w-full h-full object-cover" 
                src={aboutImage2} 
                alt="Personal training session" 
                variants={imageHoverVariants}
              />
            </motion.div>
            <motion.div 
              className="overflow-hidden rounded-lg h-64 shadow-lg shadow-black/50 border-2 border-gray-800"
              whileHover="hover"
            >
              <motion.img 
                className="w-full h-full object-cover" 
                src={aboutImage3} 
                alt="Group fitness class" 
                variants={imageHoverVariants}
              />
            </motion.div>
            <motion.div 
              className="overflow-hidden rounded-lg h-64 mt-8 shadow-lg shadow-black/50 border-2 border-gray-800"
              whileHover="hover"
            >
              <motion.img 
                className="w-full h-full object-cover" 
                src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800" 
                alt="Cardio equipment area" 
                variants={imageHoverVariants}
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
