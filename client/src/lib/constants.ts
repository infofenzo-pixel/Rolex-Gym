import trainerImage from "@/assets/trainer-image.png";
import lockerRoomImage from "@/assets/locker-room.png";
import recoveryZoneImage from "@/assets/recovery-zone.png";

export const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#facilities", label: "Facilities" },
  { href: "#gallery", label: "Gallery" },
  { href: "#trainers", label: "Trainers" },
  { href: "#pricing", label: "Pricing" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" },
];

export const STATS = [
  { id: 1, value: 5, label: "Years Experience" },
  { id: 2, value: 1000, label: "Active Members" },
  { id: 3, value: 12, label: "Expert Trainers" },
  { id: 4, value: 20, label: "Fitness Programs" },
];

export const MEMBERSHIP_PLANS = [
  {
    id: "monthly",
    title: "Monthly Plan",
    price: "₹1,000",
    period: "/month",
    popular: false,
    savings: "",
    features: [
      { text: "Full gym access", included: true },
      { text: "Basic fitness assessment", included: true },
      { text: "Access to group classes", included: true },
      { text: "Locker room access", included: true },
      { text: "Personal training sessions", included: false },
    ],
  },
  {
    id: "quarterly",
    title: "3 Month Plan",
    price: "₹2,500",
    period: "/3 months",
    popular: false,
    savings: "",
    features: [
      { text: "Full gym access", included: true },
      { text: "Basic fitness assessment", included: true },
      { text: "Access to group classes", included: true },
      { text: "Locker room access", included: true },
      { text: "Personal training sessions", included: false },
    ],
  },
  {
    id: "biannual",
    title: "6 Month Plan",
    price: "₹4,000",
    period: "/6 months",
    popular: true,
    savings: "Save ₹5,000",
    features: [
      { text: "Full gym access", included: true },
      { text: "Comprehensive fitness assessment", included: true },
      { text: "Unlimited group classes", included: true },
      { text: "Locker room access", included: true },
      { text: "2 personal training sessions", included: true },
    ],
  },
  {
    id: "annual",
    title: "Annual Plan",
    price: "₹7,000",
    period: "/year",
    popular: false,
    savings: "Save ₹12,000",
    features: [
      { text: "Full gym access", included: true },
      { text: "Premium fitness assessment", included: true },
      { text: "Unlimited group classes", included: true },
      { text: "Locker room access", included: true },
      { text: "5 personal training sessions", included: true },
    ],
  },
];

export const FACILITIES = [
  {
    id: "strength",
    title: "Strength Training Zone",
    description: "Complete range of free weights, machines and functional training equipment",
    imageUrl: "https://images.unsplash.com/photo-1558611848-73f7eb4001a1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500",
  },
  {
    id: "cardio",
    title: "Cardio Theater",
    description: "Latest treadmills, ellipticals, and bikes with integrated entertainment systems",
    imageUrl: "https://images.unsplash.com/photo-1570829460005-c840387bb1ca?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500",
  },
  {
    id: "functional",
    title: "Functional Fitness Area",
    description: "Open space with kettlebells, battle ropes, medicine balls and more",
    imageUrl: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500",
  },
  {
    id: "studio",
    title: "Group Fitness Studio",
    description: "Dedicated space for yoga, HIIT, dance and other group classes",
    imageUrl: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500",
  },
  {
    id: "recovery",
    title: "Recovery Zone",
    description: "Foam rollers, stretching equipment and dedicated space for cooldown",
    imageUrl: recoveryZoneImage,
  },
  {
    id: "lockers",
    title: "Premium Locker Rooms",
    description: "Clean, modern facilities with showers and changing areas",
    imageUrl: lockerRoomImage,
  },
];

export const TRAINERS = [
  {
    id: "trainer1",
    name: "Aravind",
    role: "Head Trainer & Fitness Expert",
    description: "Certified fitness professional with expertise in strength training, functional fitness, and personalized workout programming. Passionate about helping members achieve their fitness goals through proper technique and motivation.",
    imageUrl: trainerImage,
    social: {
      instagram: "#",
      facebook: "#",
      twitter: "#",
    },
  },
];

export const BENEFITS = [
  {
    id: "equipment",
    icon: "dumbbell",
    title: "Cutting-edge Equipment",
    description: "Our gym features the latest fitness technology and equipment to ensure you get the most effective workout possible.",
  },
  {
    id: "trainers",
    icon: "users",
    title: "Expert Trainers",
    description: "Our certified trainers create personalized programs tailored to your specific fitness goals and abilities.",
  },
  {
    id: "hours",
    icon: "clock",
    title: "Flexible Hours",
    description: "With extended operating hours, you can work out on your schedule, whether early morning or late evening.",
  },
  {
    id: "community",
    icon: "heart",
    title: "Supportive Community",
    description: "Join a motivating community of like-minded individuals who support and inspire each other's fitness journeys.",
  },
];

export const TESTIMONIALS = [
  {
    id: "testimonial1",
    name: "Ananya Sharma",
    since: "Member since 2021",
    text: "Joining ROLEX FITNESS STUDIO was one of the best decisions I've made. The trainers are incredibly knowledgeable and supportive. I've lost 15kg in just 6 months and feel stronger than ever!",
    rating: 5,
    imageUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
  },
  {
    id: "testimonial2",
    name: "Vikram Mehta",
    since: "Member since 2022",
    text: "The facilities at ROLEX FITNESS STUDIO are top-notch and the atmosphere is really motivating. As someone who used to hate working out, I now look forward to my gym sessions. The results speak for themselves!",
    rating: 5,
    imageUrl: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
  },
  {
    id: "testimonial3",
    name: "Kavita Nair",
    since: "Member since 2020",
    text: "I've been a member of several gyms in Vellore, but ROLEX FITNESS STUDIO stands out for its clean facilities, professional staff, and the community feeling. The 6-month plan is excellent value for money.",
    rating: 4.5,
    imageUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
  },
  {
    id: "testimonial4",
    name: "Rahul Singh",
    since: "Member since 2022",
    text: "As a student at VIT, I needed a gym that fit my schedule and budget. ROLEX FITNESS STUDIO not only meets those needs but exceeds them with great equipment and friendly staff. Highly recommend!",
    rating: 5,
    imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
  },
];



export const CONTACT_INFO = {
  address: "Sasthri Nagar, Sainathapuram, RV Nagar, Vellore, Tamil Nadu 632001",
  phone: "9123583380",
  email: "info@rolexfitnessstudio.in",
  hours: {
    weekdays: "Morning: 5:15 AM - 10:00 AM\nEvening: 5:00 PM - 9:45 PM",
  },
  mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3920.545542520799!2d79.1209637742437!3d12.94281001862804!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525e8288f79065%3A0x83f95c004d90585!2sROLEX%20FITNESS%20STUDIO!5e0!3m2!1sen!2sin!4v1684493661134!5m2!1sen!2sin&markers=color:red%7Clabel:G%7C12.94281001862804,79.1209637742437",
  social: {
    facebook: "#",
    instagram: "https://www.instagram.com/b_fit_vellore/",
    twitter: "#",
    youtube: "#",
  },
};

export const QUICK_LINKS = [
  { href: "#about", label: "About Us" },
  { href: "#facilities", label: "Facilities" },
  { href: "#trainers", label: "Trainers" },
  { href: "#pricing", label: "Membership" },
  { href: "#contact", label: "Contact" },
];

export const SERVICES = [
  { href: "#", label: "Personal Training" },
  { href: "#", label: "Group Classes" },
  { href: "#", label: "Nutrition Planning" },
  { href: "#", label: "Fitness Assessment" },
  { href: "#", label: "Private Coaching" },
];

export const WORKING_HOURS = [
  { day: "Monday - Friday", hours: "5:00 AM - 10:00 PM" },
  { day: "Saturday", hours: "6:00 AM - 8:00 PM" },
  { day: "Sunday", hours: "6:00 AM - 8:00 PM" },
];
