import type { NextPage } from 'next';
import Head from 'next/head';
import Image from 'next/image';
import { Doctor } from '../../../types/doctor';

// In a real app, this would be fetched based on the URL
const dummyDoctor: Doctor = {
  id: '1',
  name: 'Dr. John Doe',
  specialty: 'Cardiologist',
  photo: '/placeholders/doctor-1.jpg',
  qualifications: ['MD', 'FACC'],
  ratings: { average: 4.8, count: 120 },
  testimonials: [{ patientName: 'Alice', comment: 'Very knowledgeable and caring.' }],
};

const DoctorProfilePage: NextPage = () => {
  return (
    <div>
      <Head>
        <title>{dummyDoctor.name} | HealOS</title>
        <meta name="description" content={`Profile of ${dummyDoctor.name}`} />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="p-8">
        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="flex items-center">
            <Image
              src={dummyDoctor.photo}
              alt={dummyDoctor.name}
              width={150}
              height={150}
              className="rounded-full object-cover"
            />
            <div className="ml-8">
              <h1 className="text-4xl font-bold font-alegreya-sans">{dummyDoctor.name}</h1>
              <p className="text-xl text-gray-600 font-inter">{dummyDoctor.specialty}</p>
              <div className="flex items-center mt-2">
                <span className="text-yellow-500">{'★'.repeat(Math.round(dummyDoctor.ratings.average))}</span>
                <span className="text-gray-600 ml-2">({dummyDoctor.ratings.count} reviews)</span>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <h2 className="text-2xl font-bold font-alegreya-sans">Qualifications</h2>
            <ul className="list-disc list-inside mt-2 font-inter">
              {dummyDoctor.qualifications.map((q, i) => <li key={i}>{q}</li>)}
            </ul>
          </div>

          <div className="mt-8">
            <h2 className="text-2xl font-bold font-alegreya-sans">Testimonials</h2>
            <div className="mt-2 space-y-4">
              {dummyDoctor.testimonials.map((t, i) => (
                <div key={i} className="bg-gray-100 p-4 rounded-lg">
                  <p className="font-inter">"{t.comment}"</p>
                  <p className="text-right text-gray-600 font-inter">- {t.patientName}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 text-center">
            <button className="bg-green-600 text-white px-8 py-3 rounded-md hover:bg-green-700 transition-colors duration-200">
              Book Appointment
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DoctorProfilePage;
