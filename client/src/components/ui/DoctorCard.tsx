import React from 'react';
import { Doctor } from '../../types/doctor';
import { motion } from 'framer-motion';
import Image from 'next/image';

interface DoctorCardProps {
  doctor: Doctor;
}

const DoctorCard: React.FC<DoctorCardProps> = ({ doctor }) => {
  return (
    <motion.div
      className="bg-white rounded-lg shadow-md p-6 flex flex-col items-center"
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.2 }}
    >
      <Image
        src={doctor.photo}
        alt={doctor.name}
        width={128}
        height={128}
        className="rounded-full object-cover"
      />
      <h3 className="text-xl font-bold mt-4 font-alegreya-sans">{doctor.name}</h3>
      <p className="text-gray-600 font-inter">{doctor.specialty}</p>
      <button className="mt-4 bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors duration-200">
        Book Appointment
      </button>
    </motion.div>
  );
};

export default DoctorCard;
