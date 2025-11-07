import { useState } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import galleryImage5 from "@/assets/gallery-image5.png";

const gymImages = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    alt: "Modern gym interior with weight equipment"
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    alt: "Cardio section with treadmills and bikes"
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1598136490941-30d885318abd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    alt: "Free weights area with dumbbells"
  },
  {
    id: 4,
    url: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    alt: "Fitness studio for group classes"
  },
  {
    id: 5,
    url: galleryImage5,
    alt: "Gym interior"
  },
  {
    id: 6,
    url: "https://images.unsplash.com/photo-1570829460005-c840387bb1ca?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    alt: "Functional training area with kettlebells"
  },
  {
    id: 7,
    url: "https://images.unsplash.com/photo-1576678927484-cc907957088c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    alt: "Stretching and cool-down area"
  },
  {
    id: 8,
    url: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    alt: "Gym reception and check-in area"
  }
];

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  
  const sectionVariant = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };
  
  const imageVariant = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };
  
  return (
    <section id="gallery" className="py-20 bg-background relative overflow-hidden">
      {/* Background glow effect */}
      <div className="absolute top-1/4 -left-64 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 -right-64 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2 
            className="text-4xl md:text-5xl font-bold mb-4 font-montserrat text-white"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-primary glow">OUR</span> GALLERY
          </motion.h2>
          <motion.div 
            className="w-24 h-1 bg-primary mx-auto mb-6"
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          ></motion.div>
          <motion.p 
            className="text-gray-400 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            Take a tour of our world-class facility equipped with the latest fitness technology and spacious workout areas
          </motion.p>
        </div>
        
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
          variants={sectionVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {gymImages.map((image) => (
            <motion.div 
              key={image.id}
              className="relative overflow-hidden rounded-lg shadow-xl cursor-pointer group"
              variants={imageVariant}
              onClick={() => setSelectedImage(image.url)}
            >
              <div className="aspect-w-4 aspect-h-3 bg-black">
                <img 
                  src={image.url} 
                  alt={image.alt}
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white text-lg font-semibold">View Larger</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
      
      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-4xl bg-background/95 border-gray-800 p-1">
          <div className="relative">
            <button 
              className="absolute top-4 right-4 p-2 rounded-full bg-black/50 text-white z-10"
              onClick={() => setSelectedImage(null)}
            >
              <X size={20} />
            </button>
            {selectedImage && (
              <img 
                src={selectedImage} 
                alt="Large view of gym"
                className="w-full h-auto rounded"
              />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Gallery;