import React from 'react';
import { motion } from 'framer-motion';
import { 
  CalendarIcon, 
  UserGroupIcon, 
  ClockIcon, 
  ChartBarIcon,
  PlusIcon,
  BellIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';

interface StatCard {
  title: string;
  value: string;
  change: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}

interface Appointment {
  id: string;
  patientName: string;
  time: string;
  type: string;
  status: 'upcoming' | 'completed' | 'cancelled';
}

const statCards: StatCard[] = [
  {
    title: 'Today\'s Appointments',
    value: '8',
    change: '+2 from yesterday',
    icon: CalendarIcon,
    color: 'bg-blue-500',
  },
  {
    title: 'Active Patients',
    value: '156',
    change: '+12 this month',
    icon: UserGroupIcon,
    color: 'bg-green-500',
  },
  {
    title: 'Session Duration',
    value: '45 min',
    change: 'Average',
    icon: ClockIcon,
    color: 'bg-purple-500',
  },
  {
    title: 'Patient Satisfaction',
    value: '4.8/5',
    change: '+0.2 this week',
    icon: ChartBarIcon,
    color: 'bg-orange-500',
  },
];

const recentAppointments: Appointment[] = [
  {
    id: '1',
    patientName: 'John Smith',
    time: '09:00 AM',
    type: 'Consultation',
    status: 'upcoming',
  },
  {
    id: '2',
    patientName: 'Sarah Johnson',
    time: '10:30 AM',
    type: 'Follow-up',
    status: 'upcoming',
  },
  {
    id: '3',
    patientName: 'Mike Davis',
    time: '02:00 PM',
    type: 'Emergency',
    status: 'upcoming',
  },
  {
    id: '4',
    patientName: 'Emily Wilson',
    time: '11:00 AM',
    type: 'Routine Check',
    status: 'completed',
  },
];

export const DoctorDashboard: React.FC = () => {
  const { user } = useAuth();
  const { theme } = useTheme();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'upcoming':
        return 'text-blue-600 bg-blue-50';
      case 'completed':
        return 'text-green-600 bg-green-50';
      case 'cancelled':
        return 'text-red-600 bg-red-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'upcoming':
        return <ClockIcon className="h-4 w-4" />;
      case 'completed':
        return <CheckCircleIcon className="h-4 w-4" />;
      case 'cancelled':
        return <ExclamationTriangleIcon className="h-4 w-4" />;
      default:
        return <ClockIcon className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bebas font-bold text-gray-900">
            Welcome back, {user?.name}
          </h1>
          <p className="text-gray-600 mt-1">Here's what's happening today</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors">
            <BellIcon className="h-5 w-5 text-gray-600" />
          </button>
          <button className="btn-primary flex items-center space-x-2">
            <PlusIcon className="h-4 w-4" />
            <span>New Appointment</span>
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card, index) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="card"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{card.title}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{card.value}</p>
                <p className="text-xs text-gray-500 mt-1">{card.change}</p>
              </div>
              <div className={`p-3 rounded-lg ${card.color}`}>
                <card.icon className="h-6 w-6 text-white" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Appointments */}
        <div className="lg:col-span-2">
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bebas font-semibold text-gray-900">
                Recent Appointments
              </h2>
              <button className="text-sm text-primary-600 hover:text-primary-500 font-medium">
                View all
              </button>
            </div>
            <div className="space-y-4">
              {recentAppointments.map((appointment) => (
                <motion.div
                  key={appointment.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                >
                  <div className="flex items-center space-x-4">
                    <div className={`p-2 rounded-lg ${getStatusColor(appointment.status)}`}>
                      {getStatusIcon(appointment.status)}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{appointment.patientName}</p>
                      <p className="text-sm text-gray-500">{appointment.type}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-gray-900">{appointment.time}</p>
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
                      {appointment.status}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions & Notifications */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="card">
            <h3 className="text-lg font-bebas font-semibold text-gray-900 mb-4">
              Quick Actions
            </h3>
            <div className="space-y-3">
              <button className="w-full flex items-center space-x-3 p-3 rounded-lg bg-primary-50 text-primary-700 hover:bg-primary-100 transition-colors">
                <CalendarIcon className="h-5 w-5" />
                <span className="font-medium">Schedule Appointment</span>
              </button>
              <button className="w-full flex items-center space-x-3 p-3 rounded-lg bg-gray-50 text-gray-700 hover:bg-gray-100 transition-colors">
                <UserGroupIcon className="h-5 w-5" />
                <span className="font-medium">View Patients</span>
              </button>
              <button className="w-full flex items-center space-x-3 p-3 rounded-lg bg-gray-50 text-gray-700 hover:bg-gray-100 transition-colors">
                <ChartBarIcon className="h-5 w-5" />
                <span className="font-medium">Analytics</span>
              </button>
            </div>
          </div>

          {/* Today's Schedule */}
          <div className="card">
            <h3 className="text-lg font-bebas font-semibold text-gray-900 mb-4">
              Today's Schedule
            </h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">09:00 AM</p>
                  <p className="text-xs text-gray-500">John Smith - Consultation</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">10:30 AM</p>
                  <p className="text-xs text-gray-500">Sarah Johnson - Follow-up</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-orange-50 rounded-lg">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">02:00 PM</p>
                  <p className="text-xs text-gray-500">Mike Davis - Emergency</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}; 