import React from 'react';
import { MapPin } from 'lucide-react';

export const HubComparison: React.FC = () => {
  const hubData = [
    { name: 'Mehrauli', efficiency: 95, repairs: 45, city: 'Delhi' },
    { name: 'Noida Sector 63', efficiency: 88, repairs: 52, city: 'Noida' },
    { name: 'Gurgaon Sector 48', efficiency: 92, repairs: 41, city: 'Gurgaon' },
    { name: 'Kukatpally', efficiency: 98, repairs: 48, city: 'Hyderabad' },
    { name: 'NRI Layout', efficiency: 85, repairs: 35, city: 'Bangalore' }
  ];

  const maxRepairs = Math.max(...hubData.map(hub => hub.repairs));

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Hub Comparison</h3>
        <div className="text-sm text-gray-500">
          Top 5 performing hubs
        </div>
      </div>
      
      <div className="space-y-4">
        {hubData.map((hub, index) => (
          <div key={hub.name} className="relative">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white mr-3 ${
                  index === 0 ? 'bg-yellow-500' : 
                  index === 1 ? 'bg-gray-400' : 
                  index === 2 ? 'bg-orange-600' : 'bg-gray-300'
                }`}>
                  {index + 1}
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-900">{hub.name}</div>
                  <div className="flex items-center text-xs text-gray-500">
                    <MapPin className="w-3 h-3 mr-1" />
                    {hub.city}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-semibold text-gray-900">{hub.efficiency}%</div>
                <div className="text-xs text-gray-500">{hub.repairs} repairs</div>
              </div>
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  hub.efficiency >= 95 ? 'bg-green-500' :
                  hub.efficiency >= 85 ? 'bg-yellow-500' : 'bg-red-500'
                }`}
                style={{ width: `${hub.efficiency}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};