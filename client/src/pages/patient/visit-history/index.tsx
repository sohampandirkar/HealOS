import type { NextPage } from 'next';
import Head from 'next/head';
import { Appointment } from '../../../types/appointment';
import { CalendarIcon, ClockIcon, DocumentTextIcon, UserIcon } from '@heroicons/react/24/outline';

const dummyVisits: (Appointment & { notes: string; doctorName: string; specialization: string })[] = [
  { id: '3', doctorId: '3', patientId: '1', date: '2025-07-20', time: '11:00 AM', status: 'cancelled', notes: 'Patient cancelled due to a scheduling conflict.', doctorName: 'Dr. Rahul Verma', specialization: 'Pediatrician' },
  { id: '4', doctorId: '1', patientId: '1', date: '2025-06-15', time: '09:00 AM', status: 'confirmed', notes: 'Routine check-up. Patient is in good health. Discussed diet and exercise. No issues to report.', doctorName: 'Dr. Aryan Patel', specialization: 'Cardiologist' },
];

const VisitHistoryPage: NextPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Head>
        <title>Visit History | HealOS</title>
        <meta name="description" content="View your past visit history and session notes." />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-gray-800 font-alegreya mb-8">Visit History</h1>
          
          <div className="space-y-8">
            {dummyVisits.map(visit => (
              <div key={visit.id} className="bg-white rounded-xl shadow-md p-6 transition-all hover:shadow-lg">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4">
                  <div>
                    <p className="text-xl font-bold text-gray-800 font-alegreya">{visit.doctorName}</p>
                    <p className="text-md text-emerald-600 font-semibold">{visit.specialization}</p>
                  </div>
                  <div className="flex items-center space-x-4 text-gray-600 mt-3 sm:mt-0">
                    <div className="flex items-center space-x-2">
                      <CalendarIcon className="h-5 w-5 text-gray-400" />
                      <span>{new Date(visit.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <ClockIcon className="h-5 w-5 text-gray-400" />
                      <span>{visit.time}</span>
                    </div>
                  </div>
                </div>
                
                <div className="border-t my-4"></div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
                    <DocumentTextIcon className="h-6 w-6 mr-2 text-emerald-500" />
                    Session Notes
                  </h3>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-gray-700">{visit.notes}</p>
                  </div>
                </div>

                <div className="mt-5 flex justify-end">
                  <button className="px-4 py-2 text-sm font-semibold text-white bg-emerald-600 rounded-lg hover:bg-emerald-700">
                    Download Full Report
                  </button>
                </div>
              </div>
            ))}
            {dummyVisits.length === 0 && (
              <div className="text-center py-16 text-gray-500 bg-white rounded-xl shadow-md">
                <DocumentTextIcon className="h-16 w-16 mx-auto mb-4 text-gray-300" />
                <h3 className="text-2xl font-semibold">No Visit History</h3>
                <p className="mt-2">Your past visit records will appear here.</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default VisitHistoryPage;
