import React from 'react';
import { X } from 'lucide-react';
import { FilterState } from '../../types';
import { CityHubFilter } from './CityHubFilter';
import { DateFilter } from './DateFilter';
import { TechnicianFilter } from './TechnicianFilter';

interface FilterPanelProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  onClearFilters: () => void;
}

export const FilterPanel: React.FC<FilterPanelProps> = ({
  filters,
  onFiltersChange,
  onClearFilters
}) => {
  const hasActiveFilters = filters.city || filters.hub || filters.dateRange !== 'all' || 
    filters.customDateStart || filters.customDateEnd;

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
        {hasActiveFilters && (
          <button
            onClick={onClearFilters}
            className="inline-flex items-center px-3 py-1 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500"
            aria-label="Clear all filters"
          >
            <X className="w-4 h-4 mr-1" />
            Clear All
          </button>
        )}
      </div>

      <div className="space-y-6">
        <CityHubFilter
          selectedCity={filters.city}
          selectedHub={filters.hub}
          onCityChange={(city) => onFiltersChange({ ...filters, city, hub: '' })}
          onHubChange={(hub) => onFiltersChange({ ...filters, hub })}
        />

        <DateFilter
          dateRange={filters.dateRange}
          customDateStart={filters.customDateStart}
          customDateEnd={filters.customDateEnd}
          onDateRangeChange={(dateRange) => onFiltersChange({ ...filters, dateRange })}
          onCustomDateChange={(start, end) => onFiltersChange({ 
            ...filters, 
            customDateStart: start, 
            customDateEnd: end 
          })}
        />

        <TechnicianFilter
          selectedMetric={filters.technicianMetric}
          onMetricChange={(technicianMetric) => onFiltersChange({ ...filters, technicianMetric })}
        />
      </div>
    </div>
  );
};