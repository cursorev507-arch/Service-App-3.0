import React from 'react';
import { Clock, CheckCircle, AlertCircle } from 'lucide-react';

export const WorkloadDistribution: React.FC = () => {
  const workloadData = [
    { 
      category: 'Routine Maintenance', 
      count: 156, 
      percentage: 45, 
      color: 'bg-blue-500',
      icon: CheckCircle 
    },
    { 
      category: 'Emergency Repairs', 
      count: 89, 
      percentage: 26, 
      color: 'bg-red-500',
      icon: AlertCircle 
    },
    { 
      category: 'Scheduled Service', 
      count: 67, 
      percentage: 19, 
      color: 'bg-green-500',
      icon: Clock 
    },
    { 
      category: 'Parts Replacement', 
      count: 35, 
      percentage: 10, 
      color: 'bg-yellow-500',
      icon: CheckCircle 
    }
  ];

  const total = workloadData.reduce((sum, item) => sum + item.count, 0);

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Workload Distribution</h3>
        <div className="text-sm text-gray-500">
          Total: {total} tasks
        </div>
      </div>
      
      <div className="space-y-4">
        {workloadData.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.category} className="relative">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center">
                  <div className={`w-8 h-8 rounded-lg ${item.color} flex items-center justify-center mr-3`}>
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-900">{item.category}</div>
                    <div className="text-xs text-gray-500">{item.count} tasks</div>
                  </div>
                </div>
                <div className="text-sm font-semibold text-gray-900">
                  {item.percentage}%
                </div>
              </div>
              
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${item.color}`}
                  style={{ width: `${item.percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="text-center">
          <div className="text-2xl font-bold text-gray-900">{total}</div>
          <div className="text-sm text-gray-500">Total Active Tasks</div>
        </div>
      </div>
    </div>
  );
};