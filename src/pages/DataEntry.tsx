import { motion } from 'framer-motion';
import { useForm, SubmitHandler } from 'react-hook-form';

interface WaterQualityData {
  date: string;
  time: string;
  location: string;
  ph: number;
  turbidity: number;
  dissolvedOxygen: number;
  temperature: number;
  conductivity: number;
  notes: string;
}

const DataEntry = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<WaterQualityData>();

  const onSubmit: SubmitHandler<WaterQualityData> = async (data) => {
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log('Submitted data:', data);
      reset();
      // Add success notification here
    } catch (error) {
      console.error('Error submitting data:', error);
      // Add error notification here
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-gray-800 shadow-lg rounded-lg overflow-hidden"
      >
        <div className="px-4 py-5 sm:px-6">
          <h3 className="text-lg font-medium leading-6 text-gray-900 dark:text-white">
            Water Quality Data Entry
          </h3>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Enter water quality parameters for analysis
          </p>
        </div>

        <div className="border-t border-gray-200 dark:border-gray-700">
          <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {/* Date and Time */}
              <div>
                <label
                  htmlFor="date"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  Date
                </label>
                <input
                  type="date"
                  id="date"
                  {...register('date', { required: 'Date is required' })}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:bg-gray-700 dark:border-gray-600"
                />
                {errors.date && (
                  <p className="mt-1 text-sm text-red-600">{errors.date.message}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="time"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  Time
                </label>
                <input
                  type="time"
                  id="time"
                  {...register('time', { required: 'Time is required' })}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:bg-gray-700 dark:border-gray-600"
                />
                {errors.time && (
                  <p className="mt-1 text-sm text-red-600">{errors.time.message}</p>
                )}
              </div>

              {/* Location */}
              <div className="sm:col-span-2">
                <label
                  htmlFor="location"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  Sampling Location
                </label>
                <select
                  id="location"
                  {...register('location', { required: 'Location is required' })}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:bg-gray-700 dark:border-gray-600"
                >
                  <option value="">Select a location</option>
                  <option value="station1">Station 1</option>
                  <option value="station2">Station 2</option>
                  <option value="station3">Station 3</option>
                </select>
                {errors.location && (
                  <p className="mt-1 text-sm text-red-600">{errors.location.message}</p>
                )}
              </div>

              {/* Parameters */}
              <div>
                <label
                  htmlFor="ph"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  pH Level
                </label>
                <input
                  type="number"
                  id="ph"
                  step="0.1"
                  {...register('ph', {
                    required: 'pH is required',
                    min: { value: 0, message: 'pH must be positive' },
                    max: { value: 14, message: 'pH must be less than 14' },
                  })}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:bg-gray-700 dark:border-gray-600"
                />
                {errors.ph && (
                  <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.ph.message}</p>
                )}
              </div>

              {/* Turbidity */}
              <div>
                <label htmlFor="turbidity" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Turbidity (NTU)
                </label>
                <input
                  type="number"
                  step="0.01"
                  id="turbidity"
                  {...register('turbidity', {
                    required: 'Turbidity is required',
                    min: { value: 0, message: 'Turbidity must be greater than 0' },
                  })}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:bg-gray-700 dark:border-gray-600"
                />
                {errors.turbidity && (
                  <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.turbidity.message}</p>
                )}
              </div>

              {/* Dissolved Oxygen */}
              <div>
                <label htmlFor="dissolvedOxygen" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Dissolved Oxygen (mg/L)
                </label>
                <input
                  type="number"
                  step="0.1"
                  id="dissolvedOxygen"
                  {...register('dissolvedOxygen', {
                    required: 'Dissolved Oxygen is required',
                    min: { value: 0, message: 'Dissolved Oxygen must be greater than 0' },
                  })}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:bg-gray-700 dark:border-gray-600"
                />
                {errors.dissolvedOxygen && (
                  <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.dissolvedOxygen.message}</p>
                )}
              </div>

              {/* Temperature */}
              <div>
                <label htmlFor="temperature" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Temperature (°C)
                </label>
                <input
                  type="number"
                  step="0.1"
                  id="temperature"
                  {...register('temperature', {
                    required: 'Temperature is required',
                    min: { value: -10, message: 'Temperature must be greater than -10°C' },
                    max: { value: 50, message: 'Temperature must be less than 50°C' },
                  })}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:bg-gray-700 dark:border-gray-600"
                />
                {errors.temperature && (
                  <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.temperature.message}</p>
                )}
              </div>
            </div>

            {/* Notes */}
            <div className="mt-6">
              <label htmlFor="notes" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Notes
              </label>
              <textarea
                id="notes"
                rows={3}
                {...register('notes')}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:bg-gray-700 dark:border-gray-600"
              />
            </div>

            {/* Submit Button */}
            <div className="mt-6 flex justify-end">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isSubmitting}
                className={`px-4 py-2 rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 ${
                  isSubmitting ? 'opacity-75 cursor-not-allowed' : ''
                }`}
              >
                {isSubmitting ? 'Submitting...' : 'Submit Data'}
              </motion.button>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  );
}

export default DataEntry;
