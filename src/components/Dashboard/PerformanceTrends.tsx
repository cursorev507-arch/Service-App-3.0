import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

export const PerformanceTrends: React.FC = () => {
  const trendData = [
    { period: 'Week 1', completed: 85, target: 100 },
    { period: 'Week 2', completed: 92, target: 100 },
    { period: 'Week 3', completed: 78, target: 100 },
    { period: 'Week 4', completed: 95, target: 100 },
    { period: 'This Week', completed: 87, target: 100 }
  ];

  const currentWeek = trendData[trendData.length - 1];
  const previousWeek = trendData[trendData.length - 2];
  const trend = currentWeek.completed - previousWeek.completed;
  const isPositive = trend > 0;

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Performance Trends</h3>
        <div className={`flex items-center text-sm font-medium ${
          isPositive ? 'text-green-600' : 'text-red-600'
        }`}>
          {isPositive ? (
            <TrendingUp className="w-4 h-4 mr-1" />
          ) : (
            <TrendingDown className="w-4 h-4 mr-1" />
          )}
          {Math.abs(trend)}% vs last week
        </div>
      </div>
      
      <div className="space-y-4">
        {trendData.map((item, index) => {
          const completionRate = (item.completed / item.target) * 100;
          const isCurrentWeek = index === trendData.length - 1;
          
          return (
            <div key={item.period} className="relative">
              <div className="flex items-center justify-between mb-2">
                <span className={`text-sm font-medium ${
                  isCurrentWeek ? 'text-orange-600' : 'text-gray-700'
                }`}>
                  {item.period}
                </span>
                <span className="text-sm text-gray-600">
                  {item.completed}/{item.target}
                </span>
              </div>
              
              <div className="w-full bg-gray-200 rounded-full h-3 relative overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    completionRate >= 90 
                      ? 'bg-green-500' 
                      : completionRate >= 70 
                      ? 'bg-yellow-500' 
                      : 'bg-red-500'
                  } ${isCurrentWeek ? 'ring-2 ring-orange-200' : ''}`}
                  style={{ width: `${completionRate}%` }}
                />
              </div>
              
              <div className="text-xs text-gray-500 mt-1">
                {completionRate.toFixed(1)}% completion rate
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};