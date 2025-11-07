import { motion } from "framer-motion";
import { TRAINERS } from "@/lib/constants";
import useIntersectionObserver from "@/hooks/useIntersectionObserver";
import { useRef } from "react";

const Trainers = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useIntersectionObserver(sectionRef, { threshold: 0.1 });
  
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

  return (
    <section id="trainers" ref={sectionRef} className="py-20 bg-black relative">
      {/* Section background with pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-primary/5 to-transparent"></div>
      <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-t from-primary/5 to-transparent"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          className="text-center mb-16 reveal fade-bottom"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold font-montserrat mb-4 uppercase">
            Our Expert <span className="text-primary glow">Trainer</span>
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Meet our team of certified fitness professionals dedicated to helping you achieve your goals
          </p>
        </motion.div>
        
        <motion.div 
          className="flex justify-center items-center"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {TRAINERS.map((trainer, index) => (
            <motion.div 
              key={trainer.id} 
              className="trainer-card rounded-xl overflow-hidden relative group"
              variants={itemVariants}
              transition={{ delay: index * 0.1 }}
              whileHover={{
                scale: 1.03,
                transition: { duration: 0.3 }
              }}
            >
              {/* Red border glow on hover */}
              <div className="absolute -inset-0.5 bg-primary rounded-xl opacity-0 group-hover:opacity-70 blur-sm transition-opacity duration-300 z-0"></div>
              
              <div className="absolute inset-0 bg-black rounded-xl z-10"></div>
              
              <motion.div
                className="relative z-20"
                whileHover={{
                  scale: 1.1,
                  transition: { duration: 0.5 }
                }}
              >
                <img 
                  src={trainer.imageUrl} 
                  alt={trainer.name} 
                  className="w-full h-96 object-cover rounded-t-xl" 
                />
              </motion.div>
              
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/80 to-transparent pt-10 pb-5 px-4 z-20">
                <h3 className="text-xl font-bold text-white">{trainer.name}</h3>
                <p className="text-primary font-medium">{trainer.role}</p>
              </div>
              
              <div className="trainer-info absolute inset-0 bg-gradient-to-tr from-black/90 to-primary/80 backdrop-blur-sm p-6 flex flex-col justify-center items-center text-center z-30">
                <h3 className="text-xl font-bold text-white mb-2 glow">{trainer.name}</h3>
                <p className="text-white mb-4">{trainer.description}</p>
                <div className="flex space-x-5 text-white text-lg">
                  <motion.a 
                    href={trainer.social.instagram} 
                    className="hover:text-black transition-colors w-10 h-10 flex items-center justify-center bg-primary/20 rounded-full backdrop-blur-sm border border-white/10"
                    whileHover={{ 
                      scale: 1.2,
                      backgroundColor: "rgba(255, 0, 0, 0.8)",
                      transition: { duration: 0.2 }
                    }}
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                  </motion.a>
                  <motion.a 
                    href={trainer.social.facebook} 
                    className="hover:text-black transition-colors w-10 h-10 flex items-center justify-center bg-primary/20 rounded-full backdrop-blur-sm border border-white/10"
                    whileHover={{ 
                      scale: 1.2,
                      backgroundColor: "rgba(255, 0, 0, 0.8)",
                      transition: { duration: 0.2 }
                    }}
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385h-3.047v-3.47h3.047v-2.642c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953h-1.514c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385c5.736-.9 10.125-5.864 10.125-11.854z"/>
                    </svg>
                  </motion.a>
                  <motion.a 
                    href={trainer.social.twitter} 
                    className="hover:text-black transition-colors w-10 h-10 flex items-center justify-center bg-primary/20 rounded-full backdrop-blur-sm border border-white/10"
                    whileHover={{ 
                      scale: 1.2,
                      backgroundColor: "rgba(255, 0, 0, 0.8)",
                      transition: { duration: 0.2 }
                    }}
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                    </svg>
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Trainers;
