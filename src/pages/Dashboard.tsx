import { useState } from 'react';
import { motion } from 'framer-motion';
import WaterQualityChart from '../components/charts/WaterQualityChart';
import ChartTypeSelector from '../components/ui/ChartTypeSelector';

// Sample data - replace with real data from your API
const sampleData = Array.from({ length: 24 }, (_, i) => ({
  timestamp: `${i}:00`,
  ph: 7 + Math.random() * 2,
  turbidity: Math.random() * 50,
  dissolvedOxygen: 8 + Math.random() * 4,
  temperature: 20 + Math.random() * 10,
}));

function Dashboard() {
  const [chartType, setChartType] = useState<'line' | 'bar' | 'area'>('line');

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="p-6 space-y-6"
    >
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-4xl font-bold text-foreground">Water Quality Dashboard</h1>
        <ChartTypeSelector selectedType={chartType} onTypeChange={setChartType} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <WaterQualityChart
          data={sampleData}
          chartType={chartType}
          parameter="ph"
        />
        <WaterQualityChart
          data={sampleData}
          chartType={chartType}
          parameter="turbidity"
        />
        <WaterQualityChart
          data={sampleData}
          chartType={chartType}
          parameter="dissolvedOxygen"
        />
        <WaterQualityChart
          data={sampleData}
          chartType={chartType}
          parameter="temperature"
        />
      </div>

      <motion.div 
        className="mt-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <h2 className="text-2xl font-semibold mb-4 text-foreground">Real-time Monitoring</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {Object.entries({
            'pH Level': sampleData[sampleData.length - 1].ph,
            'Turbidity': sampleData[sampleData.length - 1].turbidity,
            'Dissolved Oxygen': sampleData[sampleData.length - 1].dissolvedOxygen,
            'Temperature': sampleData[sampleData.length - 1].temperature,
          }).map(([label, value]) => (
            <motion.div
              key={label}
              whileHover={{ scale: 1.02 }}
              className="bg-background p-4 rounded-chart shadow-chart"
            >
              <h3 className="text-lg font-medium text-foreground">{label}</h3>
              <p className="text-3xl font-bold text-primary-600">
                {value.toFixed(2)}
                <span className="text-sm font-normal text-foreground ml-1">
                  {label === 'Temperature' ? '°C' : 
                   label === 'Turbidity' ? 'NTU' :
                   label === 'Dissolved Oxygen' ? 'mg/L' : ''}
                </span>
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default Dashboard;
