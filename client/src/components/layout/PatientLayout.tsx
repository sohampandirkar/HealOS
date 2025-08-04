import React from 'react';
import Link from 'next/link';

const PatientLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="flex h-screen bg-gray-100">
      <aside className="w-64 bg-white shadow-md">
        <div className="p-6">
          <h1 className="text-2xl font-bold text-green-700 font-alegreya-sans">HealOS</h1>
        </div>
        <nav className="mt-6">
          <ul>
            <li className="px-6 py-2 hover:bg-gray-200">
              <Link href="/patient/home" className="font-inter">Find Doctor</Link>
            </li>
            <li className="px-6 py-2 hover:bg-gray-200">
              <Link href="/patient/my-appointments" className="font-inter">My Appointments</Link>
            </li>
            <li className="px-6 py-2 hover:bg-gray-200">
              <Link href="/patient/visit-history" className="font-inter">Visit History</Link>
            </li>
            <li className="px-6 py-2 hover:bg-gray-200">
              <Link href="/patient/settings" className="font-inter">Profile & Settings</Link>
            </li>
            <li className="px-6 py-2 hover:bg-gray-200">
              <Link href="/patient/support" className="font-inter">Support</Link>
            </li>
          </ul>
        </nav>
      </aside>
      <main className="flex-1 p-6 overflow-y-auto">{children}</main>
    </div>
  );
};

export default PatientLayout;
