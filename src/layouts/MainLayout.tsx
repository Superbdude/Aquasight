import { useState } from 'react';
import { Link, Outlet } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChartBarIcon,
  DocumentTextIcon,
  ChartPieIcon,
  Cog6ToothIcon,
  ClipboardDocumentListIcon,
  SunIcon,
  MoonIcon,
} from '@heroicons/react/24/outline';
import { RootState } from '../app/store';
import { toggleTheme } from '../features/theme/themeSlice';

const MainLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const dispatch = useDispatch();
  const isDarkMode = useSelector((state: RootState) => state.theme.isDarkMode);

  const navItems = [
    { name: 'Dashboard', path: '/', icon: ChartBarIcon },
    { name: 'Data Entry', path: '/data-entry', icon: ClipboardDocumentListIcon },
    { name: 'Reports', path: '/reports', icon: DocumentTextIcon },
    { name: 'Trend Analysis', path: '/trends', icon: ChartPieIcon },
    { name: 'Settings', path: '/settings', icon: Cog6ToothIcon },
  ];

  return (
    <div className={isDarkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        {/* Sidebar */}
        <motion.aside
          initial={{ x: -300 }}
          animate={{ x: isSidebarOpen ? 0 : -300 }}
          className="fixed top-0 left-0 z-40 w-64 h-screen transition-transform"
        >
          <div className="h-full px-3 py-4 overflow-y-auto bg-white dark:bg-gray-800">
            <div className="flex items-center justify-between mb-5">
              <img src="../../aquasight.png" alt="AquaSight" className='w-12 h-12'/>
              <button
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="p-2 text-gray-500 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                {/* Add toggle icon */}
              </button>
            </div>
            <nav className="space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="flex items-center p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group"
                >
                  <item.icon className="w-6 h-6 text-gray-500 transition duration-75 group-hover:text-gray-900 dark:text-gray-400 dark:group-hover:text-white" />
                  <span className="ml-3">{item.name}</span>
                </Link>
              ))}
            </nav>
          </div>
        </motion.aside>

        {/* Main content */}
        <div className={`p-4 ${isSidebarOpen ? 'sm:ml-64' : ''}`}>
          {/* Header */}
          <div className="mb-4 flex justify-between items-center">
            <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">Water Quality Analysis</h1>
            <button
              onClick={() => dispatch(toggleTheme())}
              className="p-2 text-gray-500 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              {isDarkMode ? (
                <SunIcon className="w-6 h-6" />
              ) : (
                <MoonIcon className="w-6 h-6" />
              )}
            </button>
          </div>

          {/* Page content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default MainLayout;
