import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import lockerRoomImage from "@/assets/locker-room.png";
import recoveryZoneImage from "@/assets/recovery-zone.png";

interface FacilityDetailProps {
  facility: {
    id: string;
    title: string;
    description: string;
    imageUrl: string;
  };
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

// Additional images and details for each facility
const facilityDetails: Record<string, {
  images: string[];
  features: string[];
  text: string;
}> = {
  strength: {
    images: [
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    ],
    features: [
      "Free weights ranging from 1kg to 50kg",
      "Strength training machines for all muscle groups",
      "Olympic weightlifting platforms",
      "Powerlifting equipment including squat racks and bench press stations",
      "Cable machines for functional training"
    ],
    text: "Our Strength Training Zone is designed for everyone from beginners to professional bodybuilders. With state-of-the-art equipment arranged in a spacious, well-ventilated area, you'll have everything you need to build muscle, increase strength, and transform your physique."
  },
  cardio: {
    images: [
      "https://images.unsplash.com/photo-1570829460005-c840387bb1ca?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      "https://images.unsplash.com/photo-1638536532686-d610adba8a7c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      "https://images.unsplash.com/photo-1579126038374-6064e9370f0f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    ],
    features: [
      "Latest treadmills with incline and speed options",
      "Elliptical cross trainers for low-impact cardio",
      "Stationary bikes with digital displays",
      "Stair climbers and rowing machines",
      "Heart rate monitoring systems integrated with equipment"
    ],
    text: "Our Cardio Theater features the latest cardiovascular equipment with integrated entertainment systems. Watch your favorite shows, follow guided workouts, or track your stats in real-time. Each machine is equipped with a personal fan and ergonomic design for maximum comfort during your cardio sessions."
  },
  functional: {
    images: [
      "https://images.unsplash.com/photo-1574680096145-d05b474e2155?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      "https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    ],
    features: [
      "Open space for bodyweight exercises",
      "Battle ropes and suspension trainers",
      "Medicine balls and slam balls",
      "Kettlebells in various weights",
      "Agility equipment including ladders and hurdles"
    ],
    text: "The Functional Fitness Area provides an open, versatile space for dynamic workouts. From HIIT training to circuit workouts, this zone is perfect for those looking to improve overall athleticism, flexibility, and functional strength - the kind that translates to everyday activities and sports performance."
  },
  studio: {
    images: [
      "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      "https://images.unsplash.com/photo-1576678927484-cc907957088c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    ],
    features: [
      "Spacious studio with shock-absorbing flooring",
      "Wall-to-wall mirrors for proper form monitoring",
      "State-of-the-art sound system",
      "Yoga props including mats, blocks, and straps",
      "Adjustable lighting for different class atmospheres"
    ],
    text: "Our Group Fitness Studio hosts a variety of classes from high-energy HIIT and dance to mind-body focused yoga and Pilates. With professional instructors, premium equipment, and a motivating atmosphere, our classes cater to all fitness levels and preferences."
  },
  recovery: {
    images: [
      recoveryZoneImage,
      recoveryZoneImage,
      recoveryZoneImage,
    ],
    features: [
      "Foam rollers and massage tools",
      "Dedicated stretching area with mats",
      "Muscle recovery equipment",
      "Ice and heat therapy options",
      "Electronic muscle stimulation devices"
    ],
    text: "Recovery is just as important as the workout itself. Our Recovery Zone is dedicated to helping you optimize your rest periods with tools and equipment specifically designed to reduce muscle soreness, improve flexibility, and speed up recovery between workouts."
  },
  lockers: {
    images: [
      lockerRoomImage,
      lockerRoomImage,
      lockerRoomImage,
    ],
    features: [
      "Secure lockers with digital locks",
      "Clean shower facilities with complimentary toiletries",
      "Changing areas with private booths",
      "Hair dryers and grooming stations",
      "Towel service included with membership"
    ],
    text: "Our Premium Locker Rooms offer clean, comfortable spaces to prepare for and unwind after your workout. With secure storage, luxurious shower amenities, and well-maintained facilities, we ensure a seamless experience from start to finish of your gym visit."
  },
};

export const FacilityDetailDialog = ({ facility, open, onOpenChange }: FacilityDetailProps) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  const details = facilityDetails[facility.id];
  
  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % details.images.length);
  };
  
  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + details.images.length) % details.images.length);
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50" />
        <Dialog.Content className="fixed left-[50%] top-[50%] z-50 grid w-full max-w-5xl translate-x-[-50%] translate-y-[-50%] gap-4 border border-primary/20 bg-background p-0 shadow-lg duration-200 md:rounded-lg">
          <div className="flex flex-col md:flex-row h-[80vh] max-h-[800px] overflow-hidden">
            {/* Image Gallery */}
            <div className="md:w-1/2 h-full relative overflow-hidden bg-black">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentImageIndex}
                  src={details.images[currentImageIndex]}
                  alt={`${facility.title} image ${currentImageIndex + 1}`}
                  className="absolute inset-0 w-full h-full object-cover"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                />
              </AnimatePresence>
              
              {/* Image navigation */}
              <div className="absolute inset-x-0 bottom-0 flex justify-between p-4">
                <button
                  className="w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-primary/80 transition-colors"
                  onClick={prevImage}
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  className="w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-primary/80 transition-colors"
                  onClick={nextImage}
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
              
              {/* Image count indicator */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-3 py-1 bg-black/60 rounded-full text-white text-sm">
                {currentImageIndex + 1} / {details.images.length}
              </div>
            </div>
            
            {/* Details */}
            <div className="md:w-1/2 p-6 md:p-8 overflow-y-auto">
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-2xl md:text-3xl font-bold text-white">
                  <span className="text-primary">{facility.title}</span>
                </h2>
                <Dialog.Close className="rounded-full w-8 h-8 inline-flex items-center justify-center text-gray-400 hover:text-white hover:bg-primary/20 transition-colors">
                  <X className="w-5 h-5" />
                  <span className="sr-only">Close</span>
                </Dialog.Close>
              </div>
              
              <p className="text-gray-300 mb-6">
                {details.text}
              </p>
              
              <div className="bg-black/30 p-5 rounded-lg mb-6 border border-gray-800">
                <h3 className="text-xl font-semibold text-white mb-3">Features:</h3>
                <ul className="space-y-2">
                  {details.features.map((feature, index) => (
                    <motion.li 
                      key={index} 
                      className="flex items-start text-gray-300"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center mt-1 mr-3">
                        <svg className="w-3 h-3 text-primary" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      {feature}
                    </motion.li>
                  ))}
                </ul>
              </div>
              
              <div className="mt-auto pt-4 border-t border-gray-800">
                <a 
                  href="#contact" 
                  className="inline-block w-full md:w-auto text-center px-6 py-3 bg-primary hover:bg-primary/90 text-white font-bold rounded-lg transition-colors neon-btn"
                  onClick={() => onOpenChange(false)}
                >
                  <span></span>
                  <span></span>
                  <span></span>
                  <span></span>
                  BOOK A TOUR
                </a>
              </div>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};