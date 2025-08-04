import React from 'react';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';

const patients = [
  {
    name: 'Rohan Sharma',
    lastVisit: '2023-10-15',
    status: 'Active',
  },
  {
    name: 'Priya Singh',
    lastVisit: '2023-09-22',
    status: 'Active',
  },
  {
    name: 'Amit Patel',
    lastVisit: '2023-11-01',
    status: 'Inactive',
  },
  {
    name: 'Sneha Gupta',
    lastVisit: '2023-10-28',
    status: 'Active',
  },
  {
    name: 'Vikram Kumar',
    lastVisit: '2023-08-10',
    status: 'Active',
  },
];

export const PatientsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 font-sans p-8">
      <header className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800 font-alegreya">Patients</h1>
        <p className="text-gray-600 mt-2">Manage and view your patient records.</p>
      </header>

      <div className="bg-white p-8 rounded-2xl shadow-lg">
        <div className="flex justify-between items-center mb-6">
          <div className="relative w-full max-w-md">
            <MagnifyingGlassIcon className="absolute h-5 w-5 text-gray-400 left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search patients..."
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-primary-500 focus:border-primary-500"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Name
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Last Visit Date
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {patients.map((patient, index) => (
                <tr key={index}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{patient.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{patient.lastVisit}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <span
                      className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        patient.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {patient.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
