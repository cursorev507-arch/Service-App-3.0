import React from 'react';
import { Vehicle } from '../../types';

interface HubStatusChartProps {
  vehicles: Vehicle[];
  selectedHub?: string;
  onStatusClick: (status: string, vehicles: Vehicle[]) => void;
}

export const HubStatusChart: React.FC<HubStatusChartProps> = ({
  vehicles,
  selectedHub,
  onStatusClick
}) => {
  const filteredVehicles = selectedHub 
    ? vehicles.filter(v => v.hub === selectedHub)
    : vehicles;

  const statusCounts = {
    todo: filteredVehicles.filter(v => v.status === 'todo').length,
    in_progress: filteredVehicles.filter(v => v.status === 'in_progress').length,
    done: filteredVehicles.filter(v => v.status === 'done').length
  };

  const total = Object.values(statusCounts).reduce((sum, count) => sum + count, 0);

  const statusConfig = [
    { key: 'todo', label: 'To Do', color: 'bg-red-500', textColor: 'text-red-700' },
    { key: 'in_progress', label: 'In Progress', color: 'bg-yellow-500', textColor: 'text-yellow-700' },
    { key: 'done', label: 'Done', color: 'bg-green-500', textColor: 'text-green-700' }
  ];

  return (
    <div className="bg-white p-3 sm:p-4 lg:p-6 rounded-xl shadow-sm border border-gray-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 lg:mb-6">
        <h3 className="text-base lg:text-lg font-semibold text-gray-900 mb-2 sm:mb-0">
          Hub Repair Status
        </h3>
        {selectedHub && (
          <span className="text-sm lg:text-base text-gray-600 font-medium">
            {selectedHub}
          </span>
        )}
      </div>
      
      <div className="space-y-3 sm:space-y-4">
        {statusConfig.map(({ key, label, color, textColor }) => {
          const count = statusCounts[key as keyof typeof statusCounts];
          const percentage = total > 0 ? (count / total) * 100 : 0;
          
          return (
            <div key={key} className="relative">
              <div className="flex items-center justify-between mb-1.5 sm:mb-2">
                <span className="text-xs sm:text-sm font-medium text-gray-900">{label}</span>
                <span className={`text-xs sm:text-sm font-semibold ${textColor}`}>
                  {count} ({percentage.toFixed(1)}%)
                </span>
              </div>
              
              <div className="w-full bg-gray-200 rounded-full h-4 sm:h-5 relative overflow-hidden">
                <button
                  onClick={() => onStatusClick(key, filteredVehicles.filter(v => v.status === key))}
                  className={`
                    h-full rounded-full transition-all duration-500 hover:opacity-80 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500
                    ${color}
                  `}
                  style={{ width: `${percentage}%` }}
                  aria-label={`${label}: ${count} vehicles (${percentage.toFixed(1)}%). Click for details.`}
                />
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-gray-200">
        <div className="flex items-center justify-between">
          <span className="text-xs sm:text-sm font-medium text-gray-900">Total Vehicles</span>
          <span className="text-base sm:text-lg font-bold text-gray-900">{total}</span>
        </div>
      </div>
    </div>
  );
};