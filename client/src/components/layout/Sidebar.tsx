import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  HomeIcon, 
  CalendarIcon, 
  UserGroupIcon, 
  DocumentTextIcon,
  Cog6ToothIcon,
  BellIcon,
  ChartBarIcon,
  UserIcon,
  ArrowLeftOnRectangleIcon,
  Bars3Icon,
  XMarkIcon
} from '@heroicons/react/24/outline';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';

interface NavItem {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  roles: string[];
}

const doctorNavItems: NavItem[] = [
  { name: 'Dashboard', href: '/doctor/dashboard', icon: HomeIcon, roles: ['doctor'] },
  { name: 'Appointments', href: '/doctor/appointments', icon: CalendarIcon, roles: ['doctor'] },
  { name: 'Profile', href: '/doctor/profile', icon: UserIcon, roles: ['doctor'] },
  { name: 'Patients', href: '/doctor/patients', icon: UserGroupIcon, roles: ['doctor'] },
  { name: 'Sessions', href: '/doctor/sessions', icon: DocumentTextIcon, roles: ['doctor'] },
  { name: 'Analytics', href: '/doctor/analytics', icon: ChartBarIcon, roles: ['doctor'] },
  { name: 'Settings', href: '/doctor/settings', icon: Cog6ToothIcon, roles: ['doctor'] },
];

const patientNavItems: NavItem[] = [
  { name: 'Dashboard', href: '/patient/dashboard', icon: HomeIcon, roles: ['patient'] },
  { name: 'Book Appointment', href: '/patient/book', icon: CalendarIcon, roles: ['patient'] },
  { name: 'My Appointments', href: '/patient/appointments', icon: CalendarIcon, roles: ['patient'] },
  { name: 'Medical Records', href: '/patient/records', icon: DocumentTextIcon, roles: ['patient'] },
  { name: 'Profile', href: '/patient/profile', icon: UserIcon, roles: ['patient'] },
];

const adminNavItems: NavItem[] = [
  { name: 'Dashboard', href: '/admin/dashboard', icon: HomeIcon, roles: ['admin'] },
  { name: 'Doctors', href: '/admin/doctors', icon: UserGroupIcon, roles: ['admin'] },
  { name: 'Patients', href: '/admin/patients', icon: UserGroupIcon, roles: ['admin'] },
  { name: 'Analytics', href: '/admin/analytics', icon: ChartBarIcon, roles: ['admin'] },
  { name: 'Settings', href: '/admin/settings', icon: Cog6ToothIcon, roles: ['admin'] },
];

export const Sidebar: React.FC = () => {
  const { user, logout } = useAuth();
  const { theme } = useTheme();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  if (!user) return null;

  const getNavItems = () => {
    switch (user.role) {
      case 'doctor':
        return doctorNavItems;
      case 'patient':
        return patientNavItems;
      case 'admin':
        return adminNavItems;
      default:
        return [];
    }
  };

  const navItems = getNavItems();

  const handleLogout = () => {
    logout();
  };

  return (
    <>
      {/* Mobile menu button */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 rounded-lg bg-white shadow-lg border border-gray-200"
        >
          {isMobileMenuOpen ? (
            <XMarkIcon className="h-6 w-6 text-gray-600" />
          ) : (
            <Bars3Icon className="h-6 w-6 text-gray-600" />
          )}
        </button>
      </div>

      {/* Mobile menu overlay */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-black bg-opacity-50" onClick={() => setIsMobileMenuOpen(false)} />
      )}

      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-xl transform transition-transform duration-300 ease-in-out
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-center h-16 px-6 border-b border-gray-200">
            <div className="flex items-center space-x-2">
              <div 
                className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-lg"
                style={{ backgroundColor: theme.primaryColor }}
              >
                H
              </div>
              <span className="text-xl font-bebas font-semibold text-gray-900">HealOS</span>
            </div>
          </div>

          {/* User info */}
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
                <UserIcon className="h-6 w-6 text-gray-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">{user.name}</p>
                <p className="text-xs text-gray-500 capitalize">{user.role}</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
            {navItems.map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`
                    flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200
                    ${isActive 
                      ? 'bg-primary-50 text-primary-700 border-r-2 border-primary-600' 
                      : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                    }
                  `}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <item.icon className={`h-5 w-5 ${isActive ? 'text-primary-600' : 'text-gray-400'}`} />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* Bottom actions */}
          <div className="px-4 py-4 border-t border-gray-200 space-y-2">
            <button className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors duration-200">
              <BellIcon className="h-5 w-5 text-gray-400" />
              <span>Notifications</span>
            </button>
            <button
              onClick={handleLogout}
              className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors duration-200"
            >
              <ArrowLeftOnRectangleIcon className="h-5 w-5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main content margin for desktop */}
      <div className="hidden lg:block lg:ml-64" />
    </>
  );
}; 