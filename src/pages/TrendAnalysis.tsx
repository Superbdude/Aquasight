import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { useSelector } from 'react-redux';
import type { RootState } from '../app/store';

const mockData = [
  { date: '2025-01', ph: 7.2, turbidity: 0.5, dissolvedOxygen: 8.5, station: 'Station 1' },
  { date: '2025-02', ph: 7.4, turbidity: 0.4, dissolvedOxygen: 8.7, station: 'Station 1' },
  { date: '2025-03', ph: 7.1, turbidity: 0.6, dissolvedOxygen: 8.3, station: 'Station 1' },
  { date: '2025-04', ph: 7.3, turbidity: 0.3, dissolvedOxygen: 8.9, station: 'Station 1' },
  { date: '2025-05', ph: 7.5, turbidity: 0.4, dissolvedOxygen: 8.6, station: 'Station 1' },
  { date: '2025-06', ph: 7.2, turbidity: 0.5, dissolvedOxygen: 8.4, station: 'Station 1' },
  { date: '2025-01', ph: 7.3, turbidity: 0.4, dissolvedOxygen: 8.6, station: 'Station 2' },
  { date: '2025-02', ph: 7.5, turbidity: 0.3, dissolvedOxygen: 8.8, station: 'Station 2' },
  { date: '2025-03', ph: 7.2, turbidity: 0.5, dissolvedOxygen: 8.4, station: 'Station 2' },
  { date: '2025-04', ph: 7.4, turbidity: 0.2, dissolvedOxygen: 9.0, station: 'Station 2' },
  { date: '2025-05', ph: 7.6, turbidity: 0.3, dissolvedOxygen: 8.7, station: 'Station 2' },
  { date: '2025-06', ph: 7.3, turbidity: 0.4, dissolvedOxygen: 8.5, station: 'Station 2' },
];

const TrendAnalysis = () => {
  const isDarkMode = useSelector((state: RootState) => state.theme.isDarkMode);
  const [selectedStation, setSelectedStation] = useState<string>('all');
  const [selectedParameter, setSelectedParameter] = useState<string>('ph');
  const [dateRange, setDateRange] = useState({ start: '2025-01', end: '2025-06' });

  const filteredData = mockData.filter(
    (item) =>
      (selectedStation === 'all' || item.station === selectedStation) &&
      item.date >= dateRange.start &&
      item.date <= dateRange.end
  );

  const getParameterLabel = (param: string) => {
    switch (param) {
      case 'ph':
        return 'pH';
      case 'turbidity':
        return 'Turbidity (NTU)';
      case 'dissolvedOxygen':
        return 'Dissolved Oxygen (mg/L)';
      default:
        return param;
    }
  };

  const chartColors = {
    ph: '#60A5FA',
    turbidity: '#34D399',
    dissolvedOxygen: '#F472B6',
  };

  return (
    <div className="space-y-6">
      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {/* Station Filter */}
          <div>
            <label
              htmlFor="station"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              Station
            </label>
            <select
              id="station"
              value={selectedStation}
              onChange={(e) => setSelectedStation(e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:bg-gray-700 dark:border-gray-600"
            >
              <option value="all">All Stations</option>
              <option value="Station 1">Station 1</option>
              <option value="Station 2">Station 2</option>
            </select>
          </div>

          {/* Parameter Filter */}
          <div>
            <label
              htmlFor="parameter"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              Parameter
            </label>
            <select
              id="parameter"
              value={selectedParameter}
              onChange={(e) => setSelectedParameter(e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:bg-gray-700 dark:border-gray-600"
            >
              <option value="ph">pH</option>
              <option value="turbidity">Turbidity</option>
              <option value="dissolvedOxygen">Dissolved Oxygen</option>
            </select>
          </div>

          {/* Date Range */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="startDate"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                Start Date
              </label>
              <input
                type="month"
                id="startDate"
                value={dateRange.start}
                onChange={(e) =>
                  setDateRange((prev) => ({ ...prev, start: e.target.value }))
                }
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:bg-gray-700 dark:border-gray-600"
              />
            </div>
            <div>
              <label
                htmlFor="endDate"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                End Date
              </label>
              <input
                type="month"
                id="endDate"
                value={dateRange.end}
                onChange={(e) =>
                  setDateRange((prev) => ({ ...prev, end: e.target.value }))
                }
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:bg-gray-700 dark:border-gray-600"
              />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6"
      >
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
          {getParameterLabel(selectedParameter)} Trend Analysis
        </h3>
        <div className="h-96">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={filteredData}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke={isDarkMode ? '#374151' : '#E5E7EB'}
              />
              <XAxis
                dataKey="date"
                stroke={isDarkMode ? '#9CA3AF' : '#6B7280'}
                tick={{ fill: isDarkMode ? '#9CA3AF' : '#6B7280' }}
              />
              <YAxis
                stroke={isDarkMode ? '#9CA3AF' : '#6B7280'}
                tick={{ fill: isDarkMode ? '#9CA3AF' : '#6B7280' }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: isDarkMode ? '#1F2937' : '#FFFFFF',
                  border: 'none',
                  borderRadius: '0.5rem',
                  boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                }}
              />
              <Legend />
              {selectedStation === 'all' ? (
                ['Station 1', 'Station 2'].map((station, index) => (
                  <Line
                    key={station}
                    type="monotone"
                    dataKey={selectedParameter}
                    data={filteredData.filter((item) => item.station === station)}
                    name={station}
                    stroke={index === 0 ? chartColors[selectedParameter] : '#9333EA'}
                    strokeWidth={2}
                    dot={{ fill: index === 0 ? chartColors[selectedParameter] : '#9333EA' }}
                  />
                ))
              ) : (
                <Line
                  type="monotone"
                  dataKey={selectedParameter}
                  name={selectedStation}
                  stroke={chartColors[selectedParameter]}
                  strokeWidth={2}
                  dot={{ fill: chartColors[selectedParameter] }}
                />
              )}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Statistics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {['Average', 'Minimum', 'Maximum', 'Standard Deviation'].map((stat) => (
          <div
            key={stat}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6"
          >
            <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400">
              {stat}
            </h4>
            <p className="mt-2 text-2xl font-semibold text-gray-900 dark:text-white">
              {/* Add actual calculations here */}
              {stat === 'Average' ? '7.3' : stat === 'Minimum' ? '7.1' : stat === 'Maximum' ? '7.6' : '0.2'}
            </p>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default TrendAnalysis;
