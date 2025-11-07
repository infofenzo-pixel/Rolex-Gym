import { useEffect } from "react";

const ScrollReveal = () => {
  useEffect(() => {
    const reveal = () => {
      const reveals = document.querySelectorAll(".reveal");
      
      reveals.forEach((element) => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < windowHeight - elementVisible) {
          element.classList.add("active");
        } else {
          element.classList.remove("active");
        }
      });
    };
    
    window.addEventListener("scroll", reveal);
    
    // Initial check in case elements are already in view
    reveal();
    
    return () => {
      window.removeEventListener("scroll", reveal);
    };
  }, []);
  
  return null;
};

export default ScrollReveal;