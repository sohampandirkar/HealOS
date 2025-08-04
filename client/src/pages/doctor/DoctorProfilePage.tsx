import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  StarIcon,
  AcademicCapIcon,
  CheckBadgeIcon,
  UserGroupIcon,
  PhoneIcon,
  EnvelopeIcon,
  MapPinIcon
} from '@heroicons/react/24/outline';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import { CardStack } from '../../components/ui/card-stack';

interface DoctorProfile {
  id: string;
  name: string;
  specialization: string;
  qualifications: string[];
  bio: string;
  accentColor: string;
  profileImage: string;
  rating: number;
  patientsServed: number;
  yearsExperience: number;
  location: string;
  phone: string;
  email: string;
  socialLinks: {
    linkedin?: string;
    twitter?: string;
    instagram?: string;
    facebook?: string;
  };
  verified: boolean;
}

const mockDoctorProfile: DoctorProfile = {
  id: '1',
  name: 'Dr. Aryan Patel',
  specialization: 'Cardiologist',
  qualifications: ['MD - Harvard Medical School', 'Fellowship in Cardiology - Johns Hopkins', 'Board Certified - American Board of Internal Medicine'],
  bio: 'Experienced cardiologist with over 10 years of practice specializing in preventive cardiology, heart disease management, and cardiac rehabilitation. Committed to providing personalized care and building lasting relationships with patients.',
  accentColor: '#10B981',
  profileImage: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
  rating: 4.8,
  patientsServed: 156,
  yearsExperience: 10,
  location: 'New York, NY',
  phone: '+1 (555) 123-4567',
  email: 'dr.aryan@healos.com',
  socialLinks: {
    linkedin: 'https://linkedin.com/in/draryanpatel',
    twitter: 'https://twitter.com/draryanpatel',
    instagram: 'https://instagram.com/draryanpatel'
  },
  verified: true
};

const testimonials = [
  {
    id: 0,
    name: "Priya Sharma",
    designation: "Patient",
    content: (
      <p>
        Dr. Patel is an exceptional cardiologist. His expertise and compassionate
        care made all the difference in my treatment.
      </p>
    ),
  },
  {
    id: 1,
    name: "Rahul Verma",
    designation: "Patient",
    content: (
      <p>
        I've never met a doctor who is as dedicated and attentive as Dr. Patel.
        He truly listens and provides the best advice.
      </p>
    ),
  },
  {
    id: 2,
    name: "Anjali Singh",
    designation: "Patient",
    content: (
      <p>
        Thanks to Dr. Patel, my heart health has improved significantly. I
        highly recommend him to anyone seeking cardiac care.
      </p>
    ),
  },
];

export const DoctorProfilePage: React.FC = () => {
  const { user } = useAuth();
  const { theme } = useTheme();
  const [doctorProfile, setDoctorProfile] = useState<DoctorProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { scrollYProgress } = useScroll();
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.8]);
  const heroY = useTransform(scrollYProgress, [0, 1], [0, -100]);

  useEffect(() => {
    const loadDoctorProfile = async () => {
      setIsLoading(true);
      await new Promise(resolve => setTimeout(resolve, 500));
      setDoctorProfile(mockDoctorProfile);
      setIsLoading(false);
    };

    loadDoctorProfile();
  }, []);

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <StarIcon
        key={i}
        className={`h-4 w-4 ${
          i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!doctorProfile) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Profile not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Hero Section */}
      <motion.section
        className="relative min-h-[90vh] flex items-center justify-center overflow-hidden"
        style={{ scale: heroScale, y: heroY }}
      >
        {/* Animated Gradient Background */}
        <motion.div
          className="absolute inset-0"
          animate={{
            backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          style={{
            background: `radial-gradient(circle at top left, ${doctorProfile.accentColor}10, transparent 40%),
                         radial-gradient(circle at bottom right, ${doctorProfile.accentColor}10, transparent 40%),
                         #F9FAFB`,
            backgroundSize: "200% 200%",
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            {/* Profile Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
              className="relative flex justify-center"
            >
              <div className="relative w-96 h-96 group">
                <motion.div
                  className="absolute inset-0 rounded-full transition-all duration-300 ease-in-out"
                  style={{
                    boxShadow: `0 0 0px 0px ${doctorProfile.accentColor}40`,
                  }}
                  whileHover={{ 
                    scale: 1.05, 
                    boxShadow: `0 10px 40px -10px ${doctorProfile.accentColor}40`
                  }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  <img
                    src={doctorProfile.profileImage}
                    alt={`${doctorProfile.name}`}
                    className="w-full h-full object-cover rounded-full"
                    loading="lazy"
                  />
                </motion.div>
                
                {/* Verified Badge */}
                {doctorProfile.verified && (
                  <motion.div
                    initial={{ scale: 0, rotate: -45 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.5, type: "spring", stiffness: 300 }}
                    className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-md"
                  >
                    <CheckBadgeIcon 
                      className="h-8 w-8"
                      style={{ color: doctorProfile.accentColor }}
                    />
                  </motion.div>
                )}
              </div>
            </motion.div>

            {/* Hero Content */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.1,
                    delayChildren: 0.2,
                  },
                },
              }}
              className="text-center md:text-left"
            >
              <motion.h1
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
                }}
                className="text-5xl lg:text-6xl font-bold text-gray-800 mb-3 font-alegreya"
              >
                {doctorProfile.name}
              </motion.h1>
              
              <motion.p
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
                }}
                className="text-xl lg:text-2xl font-medium mb-6"
                style={{ color: doctorProfile.accentColor }}
              >
                {doctorProfile.specialization}
              </motion.p>

              {/* Trust Signals */}
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
                }}
                className="flex flex-wrap justify-center md:justify-start items-center gap-x-6 gap-y-3 mb-8"
              >
                <div className="flex items-center space-x-1.5">
                  {renderStars(doctorProfile.rating)}
                  <span className="text-sm font-semibold text-gray-700">{doctorProfile.rating}</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-600">
                  <UserGroupIcon className="h-5 w-5" />
                  <span className="text-sm font-medium">{doctorProfile.patientsServed}+ Patients</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-600">
                  <AcademicCapIcon className="h-5 w-5" />
                  <span className="text-sm font-medium">{doctorProfile.yearsExperience} Yrs Exp.</span>
                </div>
              </motion.div>

              {/* Bio Snippet */}
              <motion.p
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
                }}
                className="text-gray-600 mb-10 max-w-lg mx-auto md:mx-0"
              >
                {doctorProfile.bio}
              </motion.p>

              {/* CTA Button */}
              <motion.button
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
                }}
                whileHover={{ scale: 1.05, boxShadow: `0 10px 20px -10px ${doctorProfile.accentColor}` }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
                className="px-8 py-4 text-lg font-bold rounded-xl text-white"
                style={{ backgroundColor: doctorProfile.accentColor }}
              >
                Book Appointment
              </motion.button>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Qualifications & Testimonials Section */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.2 }}
        className="py-12 bg-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Qualifications Column */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <h2 className="text-4xl font-bold text-gray-800 font-alegreya mb-8">
                Educational Qualifications
              </h2>
              <ul className="space-y-6">
                {doctorProfile.qualifications.map((qual, index) => (
                  <motion.li 
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className="flex items-start"
                  >
                    <div className="flex-shrink-0 mt-1">
                      <AcademicCapIcon className="h-6 w-6" style={{ color: doctorProfile.accentColor }} />
                    </div>
                    <div className="ml-4">
                      <p className="text-lg font-semibold text-gray-800">{qual.split(' - ')[0]}</p>
                      <p className="text-md text-gray-600">{qual.split(' - ')[1]}</p>
                    </div>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Testimonials Column */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.3 }}
              className="flex flex-col items-center justify-center"
            >
              <h2 className="text-4xl font-bold text-gray-800 font-alegreya mb-8 text-center lg:text-left w-full">
                What Patients Say
              </h2>
              <CardStack items={testimonials} accentColor={doctorProfile.accentColor} />
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Get in Touch Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 items-start">
            <div className="lg:col-span-3">
              <h2 className="text-4xl font-bold text-gray-800 font-alegreya mb-8">
                Get in Touch
              </h2>
              <div className="bg-white p-8 rounded-2xl shadow-lg">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div className="flex items-start">
                    <div className="flex-shrink-0">
                      <PhoneIcon className="h-6 w-6" style={{ color: doctorProfile.accentColor }} />
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-semibold text-gray-800">Phone</h3>
                      <p className="text-md text-gray-600">{doctorProfile.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="flex-shrink-0">
                      <EnvelopeIcon className="h-6 w-6" style={{ color: doctorProfile.accentColor }} />
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-semibold text-gray-800">Email</h3>
                      <p className="text-md text-gray-600">{doctorProfile.email}</p>
                    </div>
                  </div>
                  <div className="flex items-start sm:col-span-2">
                    <div className="flex-shrink-0">
                      <MapPinIcon className="h-6 w-6" style={{ color: doctorProfile.accentColor }} />
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-semibold text-gray-800">Location</h3>
                      <p className="text-md text-gray-600">{doctorProfile.location}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-2 lg:mt-24">
              <h3 className="text-2xl font-bold text-gray-800 font-alegreya mb-4">A Little Note</h3>
              <p className="text-gray-600">
                Dr. Patel is currently accepting new patients. Please feel free to reach out to schedule an appointment or for any inquiries.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
