import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { FACILITIES } from "@/lib/constants";
import useIntersectionObserver from "@/hooks/useIntersectionObserver";
import { useRef, useState } from "react";
import { FacilityDetailDialog } from "./FacilityDetailDialog";

const Facilities = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useIntersectionObserver(sectionRef, { threshold: 0.1 });
  
  // State for managing which facility detail dialog is open
  const [selectedFacility, setSelectedFacility] = useState<typeof FACILITIES[0] | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  
  const handleOpenDialog = (facility: typeof FACILITIES[0]) => {
    setSelectedFacility(facility);
    setDialogOpen(true);
  };
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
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
    <section id="facilities" ref={sectionRef} className="py-20 bg-background relative overflow-hidden">
      {/* Background geometric pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      
      {/* Animated accents */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          className="text-center mb-16 reveal fade-bottom"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold font-montserrat mb-4 uppercase">
            Our <span className="text-primary glow">Facilities</span>
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Explore our state-of-the-art facilities designed to elevate your fitness experience
          </p>
        </motion.div>
        
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {FACILITIES.map((facility, index) => (
            <motion.div 
              key={facility.id} 
              className="relative rounded-xl overflow-hidden group h-80 cursor-pointer" 
              variants={itemVariants}
              transition={{ delay: index * 0.1 }}
              onClick={() => handleOpenDialog(facility)}
              whileHover={{ scale: 1.03, transition: { duration: 0.3 } }}
            >
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>
              
              {/* Content */}
              <img 
                src={facility.imageUrl} 
                alt={facility.title} 
                className="w-full h-full object-cover transition duration-500 group-hover:scale-110" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent"></div>
              
              <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
                <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-primary transition-colors">{facility.title}</h3>
                <p className="text-gray-200">{facility.description}</p>
                
                {/* View details button - appears on hover */}
                <div className="mt-4 transform translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="bg-transparent border border-primary text-primary hover:bg-primary hover:text-white"
                  >
                    View Details
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        <motion.div 
          className="mt-14 text-center reveal fade-bottom"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <Button
            asChild
            size="lg"
            className="neon-btn bg-primary hover:bg-opacity-90 text-white font-bold rounded-full text-lg"
          >
            <a href="#contact">
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              SCHEDULE A TOUR
            </a>
          </Button>
        </motion.div>
      </div>
      
      {/* Facility detail dialog */}
      {selectedFacility && (
        <FacilityDetailDialog 
          facility={selectedFacility} 
          open={dialogOpen} 
          onOpenChange={setDialogOpen} 
        />
      )}
    </section>
  );
};

export default Facilities;
