import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { MEMBERSHIP_PLANS } from "@/lib/constants";
import useIntersectionObserver from "@/hooks/useIntersectionObserver";
import { useState, useRef } from "react";
import { CheckIcon, XIcon, ZapIcon } from "lucide-react";

const Pricing = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useIntersectionObserver(sectionRef, { threshold: 0.1 });
  const [hoveredPlan, setHoveredPlan] = useState<string | null>(null);
  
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
    <section id="pricing" ref={sectionRef} className="py-20 bg-background relative overflow-hidden">
      {/* Background geometric patterns */}
      <div className="absolute inset-0 overflow-hidden opacity-5">
        <div className="absolute h-full w-full" style={{
          backgroundImage: "radial-gradient(circle at 25px 25px, rgba(255, 0, 0, 0.2) 2%, transparent 0%), " +
                          "radial-gradient(circle at 75px 75px, rgba(255, 0, 0, 0.2) 2%, transparent 0%)",
          backgroundSize: "100px 100px"
        }}></div>
      </div>
      
      {/* Animated accent */}
      <div className="absolute -top-40 -left-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          className="text-center mb-16 reveal fade-bottom"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold font-montserrat mb-4 uppercase">
            Membership <span className="text-primary glow">Plans</span>
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Choose the perfect membership plan that fits your fitness journey and budget
          </p>
        </motion.div>
        
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-6xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {MEMBERSHIP_PLANS.map((plan, index) => (
            <motion.div 
              key={plan.id} 
              className={`price-card rounded-xl overflow-hidden relative group ${
                plan.popular ? "z-10" : ""
              }`}
              variants={itemVariants}
              transition={{ delay: index * 0.1 }}
              onHoverStart={() => setHoveredPlan(plan.id)}
              onHoverEnd={() => setHoveredPlan(null)}
              whileHover={{ 
                y: -10,
                transition: { duration: 0.3 }
              }}
            >
              {/* Glowing border effect on hover */}
              <div className={`absolute -inset-0.5 bg-primary rounded-xl opacity-0 group-hover:opacity-30 transition-opacity duration-300 blur ${plan.popular ? 'opacity-30' : ''}`}></div>
              
              {/* Background effect */}
              <div className={`absolute inset-0 bg-gradient-to-b ${plan.popular ? 'from-primary/20 to-secondary' : 'from-secondary/80 to-secondary'} rounded-xl border border-gray-800 ${plan.popular ? 'border-primary' : 'group-hover:border-primary/50'} transition-colors duration-300 z-0`}></div>
              
              {plan.popular && (
                <div className="absolute top-0 right-0 bg-primary text-white px-4 py-1 text-sm font-bold z-20 rounded-bl-lg">
                  <div className="flex items-center gap-1">
                    <ZapIcon className="h-4 w-4" />
                    MOST POPULAR
                  </div>
                </div>
              )}
              
              <div className="p-8 relative z-10">
                <h3 className="text-2xl font-bold text-white mb-2">{plan.title}</h3>
                <div className="text-primary text-5xl font-bebas mb-4 glow">
                  {plan.price}
                  <span className="text-gray-400 text-xl">{plan.period}</span>
                </div>
                
                {plan.savings && (
                  <motion.p 
                    className="text-accent text-sm mb-4 bg-primary/20 inline-block px-3 py-1 rounded-full"
                    animate={{ 
                      scale: hoveredPlan === plan.id || plan.popular ? [1, 1.05, 1] : 1,
                    }}
                    transition={{ 
                      duration: 1.5, 
                      repeat: hoveredPlan === plan.id || plan.popular ? Infinity : 0,
                      repeatType: "loop" 
                    }}
                  >
                    {plan.savings}
                  </motion.p>
                )}
                
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <motion.li 
                      key={idx} 
                      className="flex items-center text-gray-300"
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.3, delay: 0.6 + (idx * 0.1) }}
                    >
                      {feature.included ? (
                        <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center mr-2">
                          <CheckIcon className="h-4 w-4 text-primary" />
                        </div>
                      ) : (
                        <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-800/50 flex items-center justify-center mr-2">
                          <XIcon className="h-4 w-4 text-gray-500" />
                        </div>
                      )}
                      <span className={feature.included ? "text-gray-100" : "text-gray-500"}>
                        {feature.text}
                      </span>
                    </motion.li>
                  ))}
                </ul>
                
                <Button 
                  asChild
                  className={`w-full neon-btn ${plan.popular ? 'bg-primary' : 'bg-primary/90'} hover:bg-primary text-white font-bold rounded-lg shadow-lg`}
                >
                  <a href="#contact">
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    GET STARTED
                  </a>
                </Button>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        <motion.div 
          className="text-center mt-12 reveal fade-bottom"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <p className="text-gray-300 mb-4">Have questions about our membership plans?</p>
          <a 
            href="#contact" 
            className="text-primary underline hover:text-white transition-colors font-medium relative inline-block group"
          >
            <span>Contact us for more information</span>
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Pricing;
