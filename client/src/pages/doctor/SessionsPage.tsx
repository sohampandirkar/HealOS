import React from 'react';

const sessions = [
  {
    patientName: 'Rohan Sharma',
    sessionDate: '2023-11-20',
    notes: 'Follow-up on blood pressure medication.',
    status: 'Upcoming',
  },
  {
    patientName: 'Priya Singh',
    sessionDate: '2023-11-18',
    notes: 'Annual check-up.',
    status: 'Upcoming',
  },
  {
    patientName: 'Amit Patel',
    sessionDate: '2023-10-05',
    notes: 'Discussed new diet plan.',
    status: 'Completed',
  },
  {
    patientName: 'Sneha Gupta',
    sessionDate: '2023-09-12',
    notes: 'Post-surgery follow-up.',
    status: 'Completed',
  },
  {
    patientName: 'Vikram Kumar',
    sessionDate: '2023-11-25',
    notes: 'Consultation for chest pain.',
    status: 'Upcoming',
  },
];

export const SessionsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 font-sans p-8">
      <header className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800 font-alegreya">Sessions</h1>
        <p className="text-gray-600 mt-2">View your past and upcoming patient sessions.</p>
      </header>

      <div className="bg-white p-8 rounded-2xl shadow-lg">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Patient Name
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Session Date
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Notes
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th scope="col" className="relative px-6 py-3">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {sessions.map((session, index) => (
                <tr key={index}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{session.patientName}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{session.sessionDate}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 truncate max-w-xs">{session.notes}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <span
                      className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        session.status === 'Upcoming' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {session.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button className="text-primary-600 hover:text-primary-900">View Details</button>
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
