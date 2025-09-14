import React from 'react';
import { Technician } from '../../types';

interface TechnicianChartProps {
  technicians: Technician[];
  metric: string;
  onBarClick: (technician: Technician) => void;
}

export const TechnicianChart: React.FC<TechnicianChartProps> = ({
  technicians,
  metric,
  onBarClick
}) => {
  const getMetricValue = (technician: Technician): number => {
    switch (metric) {
      case 'attendance': return technician.attendance;
      case 'total_done': return technician.total_done;
      case 'running_repair': return technician.running_repair_count;
      case 'hub_rfd': return technician.hub_rfd_count;
      case 'rr_rfd': return technician.rr_rfd_count;
      case 'monthly': return technician.monthly_count;
      default: return 0;
    }
  };

  const getMetricLabel = (): string => {
    switch (metric) {
      case 'attendance': return 'Attendance %';
      case 'total_done': return 'Total Done';
      case 'running_repair': return 'Running Repairs';
      case 'hub_rfd': return 'HUB RFD';
      case 'rr_rfd': return 'RR RFD';
      case 'monthly': return 'Monthly Count';
      default: return 'Metric';
    }
  };

  const maxValue = Math.max(...technicians.map(getMetricValue));

  const getBarColor = (value: number): string => {
    const percentage = maxValue > 0 ? (value / maxValue) * 100 : 0;
    if (percentage >= 80) return 'bg-green-500';
    if (percentage >= 60) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">
        Technician Performance - {getMetricLabel()}
      </h3>
      
      <div className="space-y-4">
        {technicians.map((technician) => {
          const value = getMetricValue(technician);
          const percentage = maxValue > 0 ? Math.min((value / maxValue) * 100, 100) : 0;
          
          return (
            <div key={technician.id} className="relative">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium text-gray-900">
                  {technician.name}
                </span>
                <span className="text-sm text-gray-600">
                  {value}{metric === 'attendance' ? '%' : ''}
                </span>
              </div>
              
              <div className="w-full bg-gray-200 rounded-full h-4 relative overflow-hidden">
                <button
                  onClick={() => onBarClick(technician)}
                  className={`
                    h-full rounded-full transition-all duration-500 hover:opacity-80 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500
                    ${getBarColor(value)}
                  `}
                  style={{ width: `${percentage}%` }}
                  aria-label={`${technician.name}: ${value}${metric === 'attendance' ? '%' : ''} ${getMetricLabel()}. Click for details.`}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};