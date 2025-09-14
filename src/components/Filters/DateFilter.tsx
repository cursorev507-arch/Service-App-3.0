import React from 'react';

interface DateFilterProps {
  dateRange: string;
  customDateStart?: string;
  customDateEnd?: string;
  onDateRangeChange: (range: string) => void;
  onCustomDateChange: (start: string, end: string) => void;
}

export const DateFilter: React.FC<DateFilterProps> = ({
  dateRange,
  customDateStart,
  customDateEnd,
  onDateRangeChange,
  onCustomDateChange
}) => {
  const dateOptions = [
    { value: 'dod', label: 'Day over Day' },
    { value: 'wow', label: 'Week over Week' },
    { value: 'mom', label: 'Month over Month' },
    { value: 'custom', label: 'Custom Range' },
    { value: 'all', label: 'All Dates' }
  ];

  return (
    <div className="space-y-3 sm:space-y-4">
      <h3 className="text-sm sm:text-base font-semibold text-gray-900">Date Range</h3>
      
      <div className="space-y-2 sm:space-y-3">
        <div className="grid grid-cols-2 sm:grid-cols-1 gap-1.5 sm:gap-2">
          {dateOptions.map((option) => (
            <label key={option.value} className="flex items-center">
              <input
                type="radio"
                name="dateRange"
                value={option.value}
                checked={dateRange === option.value}
                onChange={(e) => onDateRangeChange(e.target.value)}
                className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-orange-600 focus:ring-orange-500 border-gray-300"
              />
              <span className="ml-2 sm:ml-3 text-xs sm:text-sm font-medium text-gray-700 truncate">
                {option.label}
              </span>
            </label>
          ))}
        </div>

        {dateRange === 'custom' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 mt-2 sm:mt-3 p-2 sm:p-3 bg-gray-50 rounded-lg">
            <div>
              <label htmlFor="start-date" className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                Start Date
              </label>
              <input
                type="date"
                id="start-date"
                value={customDateStart || ''}
                onChange={(e) => onCustomDateChange(e.target.value, customDateEnd || '')}
                className="block w-full px-2 py-1 sm:py-1.5 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500 text-xs sm:text-sm"
              />
            </div>
            <div>
              <label htmlFor="end-date" className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                End Date
              </label>
              <input
                type="date"
                id="end-date"
                value={customDateEnd || ''}
                onChange={(e) => onCustomDateChange(customDateStart || '', e.target.value)}
                className="block w-full px-2 py-1 sm:py-1.5 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500 text-xs sm:text-sm"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};