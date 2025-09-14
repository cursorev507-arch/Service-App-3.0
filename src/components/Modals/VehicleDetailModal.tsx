import React from 'react';
import { X } from 'lucide-react';
import { Vehicle } from '../../types';

interface VehicleDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  vehicles: Vehicle[];
  title: string;
}

export const VehicleDetailModal: React.FC<VehicleDetailModalProps> = ({
  isOpen,
  onClose,
  vehicles,
  title
}) => {
  if (!isOpen) return null;

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      todo: { label: 'To Do', class: 'bg-red-100 text-red-800' },
      in_progress: { label: 'In Progress', class: 'bg-yellow-100 text-yellow-800' },
      done: { label: 'Done', class: 'bg-green-100 text-green-800' }
    };
    
    const config = statusConfig[status as keyof typeof statusConfig];
    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full ${config.class}`}>
        {config.label}
      </span>
    );
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-2 sm:p-4 z-50 lg:ml-64">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-4xl max-h-[90vh] sm:max-h-[80vh] overflow-hidden">
        {/* Modal Header */}
        <div className="px-3 sm:px-6 py-3 sm:py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-base sm:text-xl font-semibold text-gray-900 truncate pr-4">{title}</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-orange-500 rounded-lg p-1.5 sm:p-2"
              aria-label="Close modal"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>
        </div>
        
        {/* Modal Content */}
        <div className="overflow-auto max-h-[calc(90vh-8rem)] sm:max-h-[60vh]">
          <div className="px-3 sm:px-6 py-3 sm:py-4">
            {vehicles.length === 0 ? (
              <div className="text-center py-6 sm:py-8">
                <p className="text-sm sm:text-base text-gray-500">No vehicles found for the selected criteria.</p>
              </div>
            ) : (
              <div className="overflow-x-auto -mx-3 sm:-mx-6">
                {/* Mobile View: Card Layout */}
                <div className="sm:hidden space-y-3">
                  {vehicles.map((vehicle, index) => (
                    <div key={`${vehicle.vehicle_id}-${index}`} className="bg-white px-3 py-3 border-b border-gray-200 last:border-b-0">
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-sm font-medium text-gray-900">{vehicle.vehicle_id}</span>
                        {getStatusBadge(vehicle.status)}
                      </div>
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs text-gray-500">
                          <span>Hub:</span>
                          <span className="font-medium">{vehicle.hub}</span>
                        </div>
                        <div className="flex justify-between text-xs text-gray-500">
                          <span>Date:</span>
                          <span className="font-medium">{new Date(vehicle.date).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Desktop View: Table Layout */}
                <table className="hidden sm:table min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Vehicle ID
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Hub
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Date
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {vehicles.map((vehicle, index) => (
                      <tr key={`${vehicle.vehicle_id}-${index}`} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {vehicle.vehicle_id}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {vehicle.hub}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {new Date(vehicle.date).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {getStatusBadge(vehicle.status)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
        
        {/* Modal Footer */}
        <div className="px-3 sm:px-6 py-3 sm:py-4 border-t border-gray-200 bg-gray-50">
          <div className="flex flex-col-reverse sm:flex-row sm:justify-between sm:items-center gap-3 sm:gap-0">
            <span className="text-xs sm:text-sm text-gray-600 text-center sm:text-left">
              Total: {vehicles.length} vehicle{vehicles.length !== 1 ? 's' : ''}
            </span>
            <button
              onClick={onClose}
              className="w-full sm:w-auto px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};