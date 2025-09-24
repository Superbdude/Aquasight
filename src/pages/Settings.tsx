import { motion } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import { Switch } from '@headlessui/react';
import { toggleTheme } from '../features/theme/themeSlice';
import type { RootState } from '../app/store';

const Settings = () => {
  const dispatch = useDispatch();
  const isDarkMode = useSelector((state: RootState) => state.theme.isDarkMode);

  const sections = [
    {
      title: 'Appearance',
      settings: [
        {
          name: 'Dark Mode',
          description: 'Toggle between light and dark theme',
          value: isDarkMode,
          onChange: () => dispatch(toggleTheme()),
          type: 'toggle',
        },
      ],
    },
    {
      title: 'Notifications',
      settings: [
        {
          name: 'Email Notifications',
          description: 'Receive email notifications for reports and alerts',
          value: true,
          onChange: () => console.log('Toggle email notifications'),
          type: 'toggle',
        },
        {
          name: 'Alert Threshold',
          description: 'Set threshold for water quality alerts',
          value: 'medium',
          options: ['low', 'medium', 'high'],
          onChange: () => console.log('Change alert threshold'),
          type: 'select',
        },
      ],
    },
    {
      title: 'Data Display',
      settings: [
        {
          name: 'Default Chart Type',
          description: 'Choose the default chart type for data visualization',
          value: 'line',
          options: ['line', 'bar', 'area'],
          onChange: () => console.log('Change default chart type'),
          type: 'select',
        },
        {
          name: 'Show Grid Lines',
          description: 'Display grid lines in charts',
          value: true,
          onChange: () => console.log('Toggle grid lines'),
          type: 'toggle',
        },
      ],
    },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {sections.map((section, sectionIndex) => (
        <motion.div
          key={section.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: sectionIndex * 0.1 }}
          className="bg-white dark:bg-gray-800 shadow-lg rounded-lg overflow-hidden"
        >
          <div className="px-4 py-5 sm:px-6">
            <h3 className="text-lg font-medium leading-6 text-gray-900 dark:text-white">
              {section.title}
            </h3>
          </div>
          <div className="border-t border-gray-200 dark:border-gray-700">
            <dl className="divide-y divide-gray-200 dark:divide-gray-700">
              {section.settings.map((setting, settingIndex) => (
                <motion.div
                  key={setting.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: (sectionIndex * 0.1) + (settingIndex * 0.1) }}
                  className="px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6"
                >
                  <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">
                    {setting.name}
                  </dt>
                  <dd className="mt-1 flex justify-between items-center text-sm text-gray-900 dark:text-white sm:col-span-2 sm:mt-0">
                    <span className="text-gray-500 dark:text-gray-400">
                      {setting.description}
                    </span>
                    {setting.type === 'toggle' ? (
                      <Switch
                        checked={setting.value as boolean}
                        onChange={setting.onChange}
                        className={`${
                          setting.value ? 'bg-primary-600' : 'bg-gray-200 dark:bg-gray-700'
                        } relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2`}
                      >
                        <span className="sr-only">{setting.name}</span>
                        <span
                          className={`${
                            setting.value ? 'translate-x-5' : 'translate-x-0'
                          } pointer-events-none relative inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out`}
                        />
                      </Switch>
                    ) : (
                      <select
                        value={setting.value as string}
                        onChange={(e) => setting.onChange(e.target.value)}
                        className="mt-1 block w-40 rounded-md border-gray-300 py-2 pl-3 pr-10 text-base focus:border-primary-500 focus:outline-none focus:ring-primary-500 sm:text-sm dark:bg-gray-700 dark:border-gray-600"
                      >
                        {setting.options?.map((option) => (
                          <option key={option} value={option}>
                            {option.charAt(0).toUpperCase() + option.slice(1)}
                          </option>
                        ))}
                      </select>
                    )}
                  </dd>
                </motion.div>
              ))}
            </dl>
          </div>
        </motion.div>
      ))}

      {/* User Profile Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: sections.length * 0.1 }}
        className="bg-white dark:bg-gray-800 shadow-lg rounded-lg overflow-hidden"
      >
        <div className="px-4 py-5 sm:px-6">
          <h3 className="text-lg font-medium leading-6 text-gray-900 dark:text-white">
            User Profile
          </h3>
        </div>
        <div className="border-t border-gray-200 dark:border-gray-700">
          <div className="px-4 py-5 sm:p-6">
            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0">
                <div className="h-12 w-12 rounded-full bg-primary-600 flex items-center justify-center text-white text-lg font-semibold">
                  JD
                </div>
              </div>
              <div>
                <h4 className="text-lg font-medium text-gray-900 dark:text-white">
                  John Doe
                </h4>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Water Quality Analyst
                </p>
              </div>
              <button className="ml-auto px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500">
                Edit Profile
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Settings;
