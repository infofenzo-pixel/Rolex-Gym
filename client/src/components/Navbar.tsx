import { useState, useEffect } from "react";
import { NAV_LINKS } from "@/lib/constants";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      // Handle navbar background on scroll
      const isScrolled = window.scrollY > 50;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
      
      // Handle active section highlighting
      const sections = NAV_LINKS.map(link => link.href.substring(1));
      const scrollPosition = window.scrollY + 100;
      
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && section.offsetTop <= scrollPosition) {
          if (activeLink !== sections[i]) {
            setActiveLink(sections[i]);
          }
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [scrolled, activeLink]);

  // Navbar link item animation variants
  const navItemVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.2 + custom * 0.1,
        duration: 0.5,
        ease: "easeOut"
      }
    })
  };

  return (
    <motion.nav
      className="fixed top-0 w-full z-50"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <div 
        className={`container mx-auto px-4 ${
          scrolled ? "py-2" : "py-3"
        } flex justify-between items-center ${
          scrolled ? "bg-black/90" : "bg-transparent"
        } bg-blur ${
          scrolled ? "shadow-lg shadow-black/30" : ""
        } transition-all duration-500`}
      >
        <motion.div 
          className="flex items-center"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <a href="#" className="text-primary font-bebas text-4xl tracking-wider glow">
            ROLEX FITNESS STUDIO
          </a>
        </motion.div>
        
        <div className="hidden md:flex space-x-6 items-center">
          {NAV_LINKS.map((link, index) => {
            const isActive = link.href.substring(1) === activeLink;
            return (
              <motion.a 
                key={link.href}
                href={link.href} 
                custom={index}
                variants={navItemVariants}
                initial="hidden"
                animate="visible"
                className={`interactive-item text-white hover:text-primary transition-colors font-montserrat text-sm font-semibold uppercase relative ${
                  isActive ? "text-primary" : ""
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span 
                    layoutId="activeSection"
                    className="absolute -bottom-2 left-0 w-full h-0.5 bg-primary"
                  />
                )}
              </motion.a>
            );
          })}
          <motion.div
            custom={NAV_LINKS.length}
            variants={navItemVariants}
            initial="hidden"
            animate="visible"
          >
            <Button 
              asChild
              className="ml-4 neon-btn bg-primary hover:bg-opacity-90 text-white font-montserrat text-sm font-bold uppercase rounded-full interactive-item"
            >
              <a href="#contact">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                Join Now
              </a>
            </Button>
          </motion.div>
        </div>
        
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white focus:outline-none interactive-item"
          aria-label="Toggle mobile menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          whileTap={{ scale: 0.95 }}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </motion.button>
      </div>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="md:hidden bg-black/95 py-4 px-6 absolute w-full shadow-lg shadow-black/50"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex flex-col space-y-4">
              {NAV_LINKS.map((link, index) => {
                const isActive = link.href.substring(1) === activeLink;
                return (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    className={`text-white hover:text-primary transition-colors font-montserrat text-sm font-semibold uppercase ${
                      isActive ? "text-primary" : ""
                    }`}
                    onClick={() => setIsOpen(false)}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    {link.label}
                  </motion.a>
                );
              })}
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: NAV_LINKS.length * 0.05 }}
              >
                <Button 
                  asChild
                  className="neon-btn bg-primary hover:bg-opacity-90 text-white font-montserrat text-sm font-bold uppercase rounded-full w-full"
                >
                  <a href="#contact" onClick={() => setIsOpen(false)}>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    Join Now
                  </a>
                </Button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
