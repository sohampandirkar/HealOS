import type { NextPage } from 'next';
import Head from 'next/head';
import { useState } from 'react';
import { Appointment } from '../../../types/appointment';
import { CalendarIcon, ClockIcon, UserIcon, CheckCircleIcon, XCircleIcon, ExclamationCircleIcon, PlusIcon } from '@heroicons/react/24/outline';

const dummyAppointments: (Appointment & { doctorName: string, specialization: string })[] = [
  { id: '1', doctorId: '1', patientId: '1', date: '2025-08-10', time: '10:00 AM', status: 'confirmed', doctorName: 'Dr. Aryan Patel', specialization: 'Cardiologist' },
  { id: '2', doctorId: '2', patientId: '1', date: '2025-08-12', time: '02:30 PM', status: 'pending', doctorName: 'Dr. Priya Sharma', specialization: 'Dermatologist' },
  { id: '3', doctorId: '3', patientId: '1', date: '2025-07-20', time: '11:00 AM', status: 'cancelled', doctorName: 'Dr. Rahul Verma', specialization: 'Pediatrician' },
  { id: '4', doctorId: '1', patientId: '1', date: '2025-06-15', time: '09:00 AM', status: 'confirmed', doctorName: 'Dr. Aryan Patel', specialization: 'Cardiologist' },
];

const getStatusInfo = (status: Appointment['status']) => {
  switch (status) {
    case 'confirmed': return {
      className: 'bg-emerald-100 text-emerald-800',
      icon: <CheckCircleIcon className="h-5 w-5 text-emerald-600" />
    };
    case 'pending': return {
      className: 'bg-amber-100 text-amber-800',
      icon: <ExclamationCircleIcon className="h-5 w-5 text-amber-600" />
    };
    case 'cancelled': return {
      className: 'bg-rose-100 text-rose-800',
      icon: <XCircleIcon className="h-5 w-5 text-rose-600" />
    };
  }
};

const MyAppointmentsPage: NextPage = () => {
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>('upcoming');

  const upcomingAppointments = dummyAppointments.filter(a => new Date(a.date) >= new Date() && a.status !== 'cancelled');
  const pastAppointments = dummyAppointments.filter(a => new Date(a.date) < new Date() || a.status === 'cancelled');

  const AppointmentCard = ({ app }: { app: (typeof dummyAppointments)[0] }) => {
    const statusInfo = getStatusInfo(app.status);
    return (
      <div className="bg-white rounded-xl shadow-md p-6 mb-6 transition-all hover:shadow-lg">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
          <div>
            <p className="text-xl font-bold text-gray-800 font-alegreya">{app.doctorName}</p>
            <p className="text-md text-emerald-600 font-semibold">{app.specialization}</p>
          </div>
          <div className={`flex items-center space-x-2 px-3 py-1.5 rounded-full text-sm font-medium mt-3 sm:mt-0 ${statusInfo.className}`}>
            {statusInfo.icon}
            <span>{app.status.charAt(0).toUpperCase() + app.status.slice(1)}</span>
          </div>
        </div>
        <div className="border-t my-4"></div>
        <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-8 text-gray-600">
          <div className="flex items-center space-x-2">
            <CalendarIcon className="h-5 w-5 text-gray-400" />
            <span>{new Date(app.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
          </div>
          <div className="flex items-center space-x-2">
            <ClockIcon className="h-5 w-5 text-gray-400" />
            <span>{app.time}</span>
          </div>
        </div>
        {app.status === 'confirmed' && new Date(app.date) >= new Date() && (
          <div className="mt-4 flex space-x-3">
            <button className="px-4 py-2 text-sm font-semibold text-white bg-emerald-600 rounded-lg hover:bg-emerald-700">Join Video Call</button>
            <button className="px-4 py-2 text-sm font-semibold text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300">Reschedule</button>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Head>
        <title>My Appointments | HealOS</title>
        <meta name="description" content="View your upcoming and past appointments." />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-4xl font-bold text-gray-800 font-alegreya">My Appointments</h1>
            <button className="flex items-center space-x-2 px-4 py-2 bg-emerald-600 text-white rounded-lg font-semibold hover:bg-emerald-700 transition-colors">
              <PlusIcon className="h-5 w-5" />
              <span>Book New</span>
            </button>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-2 mb-8 flex space-x-2">
            <button
              className={`w-full py-3 text-center font-semibold rounded-lg transition-colors ${activeTab === 'upcoming' ? 'bg-emerald-600 text-white shadow' : 'text-gray-600 hover:bg-gray-100'}`}
              onClick={() => setActiveTab('upcoming')}
            >
              Upcoming
            </button>
            <button
              className={`w-full py-3 text-center font-semibold rounded-lg transition-colors ${activeTab === 'past' ? 'bg-emerald-600 text-white shadow' : 'text-gray-600 hover:bg-gray-100'}`}
              onClick={() => setActiveTab('past')}
            >
              Past
            </button>
          </div>

          <div>
            {(activeTab === 'upcoming' ? upcomingAppointments : pastAppointments).map(app => (
              <AppointmentCard key={app.id} app={app} />
            ))}
            {(activeTab === 'upcoming' && upcomingAppointments.length === 0) && (
              <div className="text-center py-12 text-gray-500">
                <CalendarIcon className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <h3 className="text-xl font-semibold">No upcoming appointments</h3>
                <p>You can book a new appointment anytime.</p>
              </div>
            )}
            {(activeTab === 'past' && pastAppointments.length === 0) && (
              <div className="text-center py-12 text-gray-500">
                <CalendarIcon className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <h3 className="text-xl font-semibold">No past appointments</h3>
                <p>Your appointment history will appear here.</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default MyAppointmentsPage;
