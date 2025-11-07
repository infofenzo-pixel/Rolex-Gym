import { motion } from "framer-motion";

const Quote = () => {
  return (
    <motion.div 
      className="py-20 text-center bg-black"
      style={{
        background: "#000000",
        boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
        borderRadius: "10px"
      }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4">
        <h2 className="font-bebas text-5xl md:text-7xl text-primary mb-6 leading-tight">
          "YOUR DESIRE TO CHANGE<br/>MUST BE GREATER THAN<br/>YOUR DESIRE TO STAY THE SAME"
        </h2>
        <div className="w-24 h-1 bg-primary mx-auto"></div>
      </div>
    </motion.div>
  );
};

export default Quote;
