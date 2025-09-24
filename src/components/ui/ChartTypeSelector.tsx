import { motion } from 'framer-motion';
import { ChartBarIcon, PresentationChartLineIcon as ChartLineIcon, ChartBarSquareIcon as ChartAreaIcon } from '@heroicons/react/24/outline';

interface ChartTypeSelectorProps {
  selectedType: 'line' | 'bar' | 'area';
  onTypeChange: (type: 'line' | 'bar' | 'area') => void;
}

export default function ChartTypeSelector({ selectedType, onTypeChange }: ChartTypeSelectorProps) {
  const chartTypes = [
    {
      type: 'line' as const,
      icon: ChartLineIcon,
      label: 'Line Chart',
    },
    {
      type: 'bar' as const,
      icon: ChartBarIcon,
      label: 'Bar Chart',
    },
    {
      type: 'area' as const,
      icon: ChartAreaIcon,
      label: 'Area Chart',
    },
  ];

  return (
    <div className="flex space-x-2 mb-4">
      {chartTypes.map(({ type, icon: Icon, label }) => (
        <motion.button
          key={type}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onTypeChange(type)}
          className={`
            flex items-center space-x-2 px-4 py-2 rounded-chart
            ${
              selectedType === type
                ? 'bg-primary-600 text-white'
                : 'bg-background text-foreground hover:bg-primary-50 dark:hover:bg-primary-900'
            }
            transition-colors duration-200
          `}
        >
          <Icon className="w-5 h-5" />
          <span>{label}</span>
        </motion.button>
      ))}
    </div>
  );
}
