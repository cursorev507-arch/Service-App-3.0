import React, { useState, useEffect, useRef } from 'react';
import { FilterState, DashboardMetrics, Technician, Vehicle } from '../../types';
import { CityHubFilter } from '../Filters/CityHubFilter';
import { DateFilter } from '../Filters/DateFilter';
import { TechnicianFilter } from '../Filters/TechnicianFilter';
import { MetricsOverview } from './MetricsOverview';
import { TechnicianChart } from './TechnicianChart';
import { HubStatusChart } from './HubStatusChart';
import { PerformanceTrends } from './PerformanceTrends';
import { HubComparison } from './HubComparison';
import { WorkloadDistribution } from './WorkloadDistribution';
import { VehicleDetailModal } from '../Modals/VehicleDetailModal';
import { technicians, vehicles, hubs } from '../../data/mockData';
import html2canvas from 'html2canvas';
import { X } from 'lucide-react';

export const HubPerformanceDashboard: React.FC = () => {
  const dashboardRef = useRef<HTMLDivElement>(null);
  const [filters, setFilters] = useState<FilterState>({
    city: '',
    hub: '',
    dateRange: 'all',
    technicianMetric: 'attendance'
  });

  const [modalData, setModalData] = useState<{
    isOpen: boolean;
    vehicles: Vehicle[];
    title: string;
  }>({
    isOpen: false,
    vehicles: [],
    title: ''
  });

  const [metrics, setMetrics] = useState<DashboardMetrics>({
    totalTechnicians: 8,
    averageAttendance: 91.2,
    totalRepairsCompleted: 345,
    hubsOperational: 28,
    todayTarget: 450,
    todayCompleted: 387
  });

  // Filter technicians based on current filters
  const filteredTechnicians = technicians.filter(tech => {
    if (filters.hub) {
      const hub = hubs.find(h => h.hub_name === filters.hub);
      return hub && tech.hub_id === hub.hub_id;
    }
    if (filters.city) {
      const cityHubs = hubs.filter(h => 
        h.location.toLowerCase().includes(filters.city.toLowerCase())
      );
      return cityHubs.some(h => h.hub_id === tech.hub_id);
    }
    return true;
  });

  // Filter vehicles based on current filters  
  const filteredVehicles = vehicles.filter(vehicle => {
    if (filters.hub && vehicle.hub !== filters.hub) return false;
    if (filters.city) {
      const hub = hubs.find(h => h.hub_name === vehicle.hub);
      return hub && hub.location.toLowerCase().includes(filters.city.toLowerCase());
    }
    return true;
  });

  const handleClearFilters = () => {
    setFilters({
      city: '',
      hub: '',
      dateRange: 'all',
      technicianMetric: 'attendance'
    });
  };

  const handleTechnicianClick = (technician: Technician) => {
    // Find vehicles assigned to this technician
    const techVehicles = filteredVehicles.filter(v => v.technician_id === technician.id);
    setModalData({
      isOpen: true,
      vehicles: techVehicles,
      title: `Vehicles assigned to ${technician.name}`
    });
  };

  const handleStatusClick = (status: string, statusVehicles: Vehicle[]) => {
    setModalData({
      isOpen: true,
      vehicles: statusVehicles,
      title: `Vehicles with status: ${status.replace('_', ' ').toUpperCase()}`
    });
  };

  const handleDownloadReport = async () => {
    if (!dashboardRef.current) return;

    try {
      // Add a timestamp and report header
      const reportHeader = document.createElement('div');
      reportHeader.className = 'bg-orange-500 text-white p-4 text-center font-bold text-xl';
      reportHeader.textContent = `Eveez Hub Performance Report - ${new Date().toLocaleDateString()}`;
      
      dashboardRef.current.insertBefore(reportHeader, dashboardRef.current.firstChild);

      const canvas = await html2canvas(dashboardRef.current, {
        backgroundColor: '#ffffff',
        scale: 2,
        logging: false,
        allowTaint: false,
        useCORS: true
      });

      // Remove the header after capture
      reportHeader.remove();

      // Download the image
      const link = document.createElement('a');
      link.download = `eveez-hub-report-${new Date().toISOString().split('T')[0]}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (error) {
      console.error('Error generating report:', error);
      alert('Error generating report. Please try again.');
    }
  };

  useEffect(() => {
    // Update metrics when filters change
    const activeHubs = new Set(filteredVehicles.map(v => v.hub)).size;
    const completedToday = filteredVehicles.filter(v => 
      v.status === 'done' && v.date === new Date().toISOString().split('T')[0]
    ).length;
    
    setMetrics(prev => ({
      ...prev,
      totalTechnicians: filteredTechnicians.length,
      averageAttendance: filteredTechnicians.length > 0 
        ? Math.round(filteredTechnicians.reduce((sum, tech) => sum + tech.attendance, 0) / filteredTechnicians.length)
        : 0,
      totalRepairsCompleted: filteredTechnicians.reduce((sum, tech) => sum + tech.total_done, 0),
      hubsOperational: activeHubs,
      todayCompleted: completedToday
    }));
  }, [filteredTechnicians, filteredVehicles]);

  return (
    <div ref={dashboardRef} className="min-h-screen bg-gray-50 lg:ml-64">
      {/* Main content area with responsive padding */}
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 py-4 sm:py-6 lg:py-8">
        {/* Filters Section */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-3 sm:p-4 lg:p-6 mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 lg:mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
            {(filters.city || filters.hub || filters.dateRange !== 'all' || 
              filters.customDateStart || filters.customDateEnd) && (
              <button
                onClick={handleClearFilters}
                className="inline-flex items-center px-3 py-1.5 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 w-full sm:w-auto justify-center"
                aria-label="Clear all filters"
              >
                <X className="w-4 h-4 mr-1.5" />
                Clear All
              </button>
            )}
          </div>
          
          {/* Responsive grid for filters */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
            <CityHubFilter
              selectedCity={filters.city}
              selectedHub={filters.hub}
              onCityChange={(city) => setFilters({ ...filters, city, hub: '' })}
              onHubChange={(hub) => setFilters({ ...filters, hub })}
            />
            
            <DateFilter
              dateRange={filters.dateRange}
              customDateStart={filters.customDateStart}
              customDateEnd={filters.customDateEnd}
              onDateRangeChange={(dateRange) => setFilters({ ...filters, dateRange })}
              onCustomDateChange={(start, end) => setFilters({ 
                ...filters, 
                customDateStart: start, 
                customDateEnd: end 
              })}
            />
            
            <TechnicianFilter
              selectedMetric={filters.technicianMetric}
              onMetricChange={(technicianMetric) => setFilters({ ...filters, technicianMetric })}
            />
          </div>
        </div>

        {/* Dashboard Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Hub Performance Dashboard</h1>
          <p className="text-base sm:text-lg text-gray-600">Monitor hub operations, technician performance, and vehicle repair status</p>
        </div>

        {/* Dashboard Content */}
        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Metrics Overview */}
          <MetricsOverview metrics={metrics} />
          
          {/* Charts Grid - 2 columns on larger screens */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-8">
            <TechnicianChart
              technicians={filteredTechnicians}
              metric={filters.technicianMetric}
              onBarClick={handleTechnicianClick}
            />
            
            <HubStatusChart
              vehicles={filteredVehicles}
              selectedHub={filters.hub}
              onStatusClick={handleStatusClick}
            />
          </div>
          
          {/* Additional Charts Grid - 3 columns on extra large screens */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-8">
            <PerformanceTrends />
            <HubComparison />
            <WorkloadDistribution />
          </div>

          {/* Report Actions Card */}
          <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-3 sm:mb-4">Daily Report Actions</h3>
            <p className="text-sm text-gray-600 mb-4">
                Download the previous day's report as a PNG image for stakeholder review.
            </p>
            <button
              onClick={handleDownloadReport}
              className="w-full sm:w-auto inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-orange-500 hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500"
            >
              Generate Daily Report
            </button>
          </div>
        </div>
      </div>

      <VehicleDetailModal
        isOpen={modalData.isOpen}
        onClose={() => setModalData({ isOpen: false, vehicles: [], title: '' })}
        vehicles={modalData.vehicles}
        title={modalData.title}
      />
    </div>
  );
};