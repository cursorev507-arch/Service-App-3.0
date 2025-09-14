import React from 'react';
import { cities, hubs } from '../../data/mockData';

interface CityHubFilterProps {
  selectedCity: string;
  selectedHub: string;
  onCityChange: (city: string) => void;
  onHubChange: (hub: string) => void;
}

export const CityHubFilter: React.FC<CityHubFilterProps> = ({
  selectedCity,
  selectedHub,
  onCityChange,
  onHubChange
}) => {
  const availableHubs = selectedCity 
    ? hubs.filter(hub => {
        const city = cities.find(c => c.city_name === selectedCity);
        return city && (hub.city_id === city.city_id || hub.location.toLowerCase().includes(selectedCity.toLowerCase()));
      })
    : [];

  return (
    <div className="space-y-3 sm:space-y-4">
      <h3 className="text-sm sm:text-base font-semibold text-gray-900">Location</h3>
      
      <div className="space-y-2 sm:space-y-3">
        <div>
          <label htmlFor="city-select" className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">
            City
          </label>
          <select
            id="city-select"
            value={selectedCity}
            onChange={(e) => onCityChange(e.target.value)}
            className="block w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500 text-xs sm:text-sm"
            aria-label="Select city"
          >
            <option value="">All Cities</option>
            {cities.map((city) => (
              <option key={city.city_id} value={city.city_name}>
                {city.city_name} ({city.city_code})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="hub-select" className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">
            Hub
          </label>
          <select
            id="hub-select"
            value={selectedHub}
            onChange={(e) => onHubChange(e.target.value)}
            disabled={!selectedCity}
            className="block w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500 text-xs sm:text-sm disabled:bg-gray-100 disabled:cursor-not-allowed"
            aria-label="Select hub"
          >
            <option value="">All Hubs in {selectedCity || 'City'}</option>
            {availableHubs.map((hub) => (
              <option key={hub.hub_id} value={hub.hub_name}>
                {hub.hub_name}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};