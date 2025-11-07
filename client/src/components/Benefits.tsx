import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { BENEFITS } from "@/lib/constants";
import useIntersectionObserver from "@/hooks/useIntersectionObserver";
import { useRef } from "react";

const iconMap: Record<string, JSX.Element> = {
  dumbbell: (
    <svg className="w-10 h-10" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125" />
    </svg>
  ),
  users: (
    <svg className="w-10 h-10" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
    </svg>
  ),
  clock: (
    <svg className="w-10 h-10" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  heart: (
    <svg className="w-10 h-10" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
    </svg>
  ),
};

const Benefits = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useIntersectionObserver(sectionRef, { threshold: 0.2 });
  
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
    <section 
      ref={sectionRef}
      className="py-20 text-center relative overflow-hidden"
    >
      {/* Video background with overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black opacity-80 z-10"></div>
        <div 
          className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black z-20"
          style={{ 
            backgroundImage: "linear-gradient(to bottom, rgba(0,0,0,0.9), rgba(0,0,0,0.7), rgba(0,0,0,0.9))"
          }}
        ></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,0,0,0.1),transparent_70%)] z-30"></div>
        <img 
          src="https://images.unsplash.com/photo-1599058917212-d750089bc07e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080"
          alt="Gym background"
          className="w-full h-full object-cover"
        />
      </div>
      
      {/* Animated grid lines */}
      <div className="absolute inset-0 z-10 opacity-10">
        <div className="h-full w-full" 
          style={{
            backgroundImage: 
              'linear-gradient(to right, rgba(255, 0, 0, 0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 0, 0, 0.5) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        ></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-40">
        <motion.div 
          className="mb-16 reveal fade-bottom"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold font-montserrat mb-4 uppercase">
            Why Choose <span className="text-primary glow relative">
              <span className="glitch" data-text="ROLEX FITNESS STUDIO">ROLEX FITNESS STUDIO</span>
            </span>
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto"></div>
        </motion.div>
        
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {BENEFITS.map((benefit, index) => (
            <motion.div 
              key={benefit.id} 
              className="p-6 bg-black/50 backdrop-blur-sm rounded-lg border border-gray-800 hover:border-primary transition-all duration-500 reveal fade-bottom"
              variants={itemVariants}
              whileHover={{ 
                y: -10,
                boxShadow: "0 20px 25px -5px rgba(255, 0, 0, 0.1), 0 10px 10px -5px rgba(255, 0, 0, 0.04)"
              }}
              custom={index}
            >
              <motion.div 
                className="text-primary text-5xl mb-4 flex justify-center"
                animate={{ 
                  y: [0, -10, 0],
                }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity,
                  repeatType: "reverse",
                  delay: index * 0.2
                }}
              >
                {iconMap[benefit.icon]}
              </motion.div>
              <h3 className="text-xl font-bold font-montserrat mb-3 uppercase text-white">{benefit.title}</h3>
              <p className="text-gray-300">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
        
        <motion.div 
          className="mt-14 reveal fade-bottom"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <Button
            asChild
            size="lg"
            className="neon-btn bg-primary hover:bg-opacity-90 text-white font-bold rounded-full text-lg"
          >
            <a href="#pricing">
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              START YOUR TRANSFORMATION
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Benefits;
