import React from 'react';
import { Download, RefreshCw } from 'lucide-react';

interface HeaderProps {
  onDownloadReport: () => void;
  onRefresh: () => void;
  isLoading?: boolean;
}

export const Header: React.FC<HeaderProps> = ({ onDownloadReport, onRefresh, isLoading }) => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200 fixed top-0 left-0 right-0 z-20">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between min-h-[4rem] py-2">
          {/* Logo and title - responsive spacing and sizing */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-orange-500 rounded-xl flex items-center justify-center flex-shrink-0">
              <span className="text-white font-bold text-sm">E</span>
            </div>
            <h1 className="text-lg sm:text-xl font-bold text-gray-900 truncate">
              Eveez Dashboard
            </h1>
          </div>
          
          {/* Action buttons - stack on mobile, row on desktop */}
          <div className="flex flex-col sm:flex-row items-end sm:items-center gap-2 sm:space-x-3">
            <button
              onClick={onRefresh}
              disabled={isLoading}
              className="inline-flex items-center px-2 sm:px-3 py-1.5 sm:py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 disabled:opacity-50"
              aria-label="Refresh dashboard data"
            >
              <RefreshCw className={`w-4 h-4 mr-1 sm:mr-2 ${isLoading ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Refresh</span>
            </button>
            
            <button
              onClick={onDownloadReport}
              className="inline-flex items-center px-2 sm:px-4 py-1.5 sm:py-2 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-orange-500 hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500"
              aria-label="Download daily report as PNG"
            >
              <Download className="w-4 h-4 mr-1 sm:mr-2" />
              <span className="hidden sm:inline">Download Report</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};