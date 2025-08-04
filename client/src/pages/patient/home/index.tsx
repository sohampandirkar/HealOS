import type { NextPage } from 'next';
import Head from 'next/head';
import { useState } from 'react';
import DoctorCard from '../../../components/ui/DoctorCard';
import { Doctor } from '../../../types/doctor';

const dummyDoctors: Doctor[] = [
  {
    id: '1',
    name: 'Dr. John Doe',
    specialty: 'Cardiologist',
    photo: '/placeholders/doctor-1.jpg',
    qualifications: ['MD', 'FACC'],
    ratings: { average: 4.8, count: 120 },
    testimonials: [{ patientName: 'Alice', comment: 'Very knowledgeable and caring.' }],
  },
  {
    id: '2',
    name: 'Dr. Jane Smith',
    specialty: 'Dermatologist',
    photo: '/placeholders/doctor-2.jpg',
    qualifications: ['MD', 'FAAD'],
    ratings: { average: 4.9, count: 98 },
    testimonials: [{ patientName: 'Bob', comment: 'Great results and friendly staff.' }],
  },
  {
    id: '3',
    name: 'Dr. Richard Roe',
    specialty: 'Orthopedist',
    photo: '/placeholders/doctor-3.jpg',
    qualifications: ['MD', 'FAAOS'],
    ratings: { average: 4.7, count: 210 },
    testimonials: [{ patientName: 'Charlie', comment: 'Excellent surgeon.' }],
  },
  {
    id: '4',
    name: 'Dr. Emily White',
    specialty: 'Pediatrician',
    photo: '/placeholders/doctor-4.jpg',
    qualifications: ['MD', 'FAAP'],
    ratings: { average: 5.0, count: 150 },
    testimonials: [{ patientName: 'David', comment: 'Wonderful with kids.' }],
  },
  {
    id: '5',
    name: 'Dr. Michael Black',
    specialty: 'Neurologist',
    photo: '/placeholders/doctor-5.jpg',
    qualifications: ['MD', 'FAAN'],
    ratings: { average: 4.8, count: 85 },
    testimonials: [{ patientName: 'Eve', comment: 'Helped me a lot with my condition.' }],
  },
  {
    id: '6',
    name: 'Dr. Sarah Green',
    specialty: 'Oncologist',
    photo: '/placeholders/doctor-6.jpg',
    qualifications: ['MD', 'FACP'],
    ratings: { average: 4.9, count: 180 },
    testimonials: [{ patientName: 'Frank', comment: 'Compassionate and professional.' }],
  },
];

const HomePage: NextPage = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredDoctors = dummyDoctors.filter(doctor =>
    doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <Head>
        <title>Find a Doctor | HealOS</title>
        <meta name="description" content="Find and book appointments with doctors." />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main>
        <div className="mb-8">
          <input
            type="text"
            placeholder="Search by name, specialty, or location..."
            className="w-full p-4 border rounded-lg"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDoctors.map(doctor => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </div>
      </main>
    </div>
  );
};

export default HomePage;
