import React from 'react';

interface TechnicianFilterProps {
  selectedMetric: string;
  onMetricChange: (metric: string) => void;
}

export const TechnicianFilter: React.FC<TechnicianFilterProps> = ({
  selectedMetric,
  onMetricChange
}) => {
  const technicianMetrics = [
    { value: 'attendance', label: 'Attendance %' },
    { value: 'total_done', label: 'Total Done' },
    { value: 'running_repair', label: 'Running Repair Count' },
    { value: 'hub_rfd', label: 'HUB RFD Count' },
    { value: 'rr_rfd', label: 'RR RFD Count' },
    { value: 'monthly', label: 'Monthly Count' }
  ];

  return (
    <div className="space-y-3 sm:space-y-4">
      <h3 className="text-sm sm:text-base font-semibold text-gray-900">Technician Metrics</h3>
      
      <div className="grid grid-cols-2 sm:grid-cols-1 gap-1.5 sm:gap-2">
        {technicianMetrics.map((metric) => (
          <label key={metric.value} className="flex items-center">
            <input
              type="radio"
              name="technicianMetric"
              value={metric.value}
              checked={selectedMetric === metric.value}
              onChange={(e) => onMetricChange(e.target.value)}
              className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-orange-600 focus:ring-orange-500 border-gray-300"
            />
            <span className="ml-2 sm:ml-3 text-xs sm:text-sm font-medium text-gray-700 truncate">
              {metric.label}
            </span>
          </label>
        ))}
      </div>
    </div>
  );
};