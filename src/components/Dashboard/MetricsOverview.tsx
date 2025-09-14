import React from 'react';
import { DashboardMetrics } from '../../types';
import { TrendingUp, Users, Wrench, Building2, Target, CheckCircle } from 'lucide-react';

interface MetricsOverviewProps {
  metrics: DashboardMetrics;
}

export const MetricsOverview: React.FC<MetricsOverviewProps> = ({ metrics }) => {
  const metricCards = [
    {
      title: 'Total Technicians',
      value: metrics.totalTechnicians,
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Average Attendance',
      value: `${metrics.averageAttendance}%`,
      icon: TrendingUp,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Repairs Completed',
      value: metrics.totalRepairsCompleted,
      icon: Wrench,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    },
    {
      title: 'Hubs Operational',
      value: metrics.hubsOperational,
      icon: Building2,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      title: "Today's Target",
      value: metrics.todayTarget,
      icon: Target,
      color: 'text-red-600',
      bgColor: 'bg-red-50'
    },
    {
      title: "Today's Completed",
      value: metrics.todayCompleted,
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-6">
      {metricCards.map((card) => {
        const Icon = card.icon;
        return (
          <div key={card.title} className="bg-white overflow-hidden shadow-sm rounded-xl border border-gray-200 hover:shadow-md transition-shadow duration-200">
            <div className="p-3 sm:p-4 lg:p-6">
              <div className="flex items-center">
                <div className={`flex-shrink-0 rounded-lg lg:rounded-xl p-2 sm:p-2.5 lg:p-3 ${card.bgColor}`}>
                  <Icon className={`w-5 h-5 sm:w-5 sm:h-5 lg:w-6 lg:h-6 ${card.color}`} aria-hidden="true" />
                </div>
                <div className="ml-3 sm:ml-4 w-0 flex-1">
                  <dl>
                    <dt className="text-xs sm:text-sm font-medium text-gray-600 truncate">
                      {card.title}
                    </dt>
                    <dd className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 mt-0.5 sm:mt-1">
                      {card.value}
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};