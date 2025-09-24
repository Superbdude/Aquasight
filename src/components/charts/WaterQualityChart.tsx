import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

interface DataPoint {
  timestamp: string;
  ph: number;
  turbidity: number;
  dissolvedOxygen: number;
  temperature: number;
}

interface WaterQualityChartProps {
  data: DataPoint[];
  chartType: 'line' | 'bar' | 'area';
  parameter: 'ph' | 'turbidity' | 'dissolvedOxygen' | 'temperature';
}

const parameterConfig = {
  ph: {
    label: 'pH Level',
    color: 'var(--chart-line-primary)',
    domain: [0, 14],
  },
  turbidity: {
    label: 'Turbidity (NTU)',
    color: 'var(--chart-bar-primary)',
    domain: [0, 100],
  },
  dissolvedOxygen: {
    label: 'Dissolved Oxygen (mg/L)',
    color: 'var(--chart-area-primary)',
    domain: [0, 20],
  },
  temperature: {
    label: 'Temperature (°C)',
    color: 'var(--chart-line-secondary)',
    domain: [-10, 50],
  },
};

export default function WaterQualityChart({ data, chartType, parameter }: WaterQualityChartProps) {
  const [isVisible, setIsVisible] = useState(false);
  const config = parameterConfig[parameter];

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const renderChart = () => {
    const commonProps = {
      data,
      margin: { top: 10, right: 30, left: 0, bottom: 0 },
    };

    switch (chartType) {
      case 'line':
        return (
          <LineChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="timestamp" />
            <YAxis domain={config.domain} />
            <Tooltip />
            <Legend />
            <Line
              type="monotone"
              dataKey={parameter}
              stroke={config.color}
              strokeWidth={2}
              dot={{ fill: config.color }}
              name={config.label}
            />
          </LineChart>
        );

      case 'bar':
        return (
          <BarChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="timestamp" />
            <YAxis domain={config.domain} />
            <Tooltip />
            <Legend />
            <Bar
              dataKey={parameter}
              fill={config.color}
              name={config.label}
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        );

      case 'area':
        return (
          <AreaChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="timestamp" />
            <YAxis domain={config.domain} />
            <Tooltip />
            <Legend />
            <Area
              type="monotone"
              dataKey={parameter}
              stroke={config.color}
              fill={config.color}
              fillOpacity={0.3}
              name={config.label}
            />
          </AreaChart>
        );

      default:
        return null;
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
          className="w-full h-[400px] p-4 bg-background rounded-chart shadow-chart hover:shadow-chart-hover transition-shadow"
        >
          <h3 className="text-chart-title font-semibold mb-4 text-foreground">
            {config.label} Trends
          </h3>
          <ResponsiveContainer width="100%" height="100%">
            {renderChart() || <div>No chart type selected</div>}
          </ResponsiveContainer>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
