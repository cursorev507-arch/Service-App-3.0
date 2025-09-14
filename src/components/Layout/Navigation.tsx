import React, { useState } from 'react';
import { BarChart3, Users, Truck, FileText, Menu, X } from 'lucide-react';

interface NavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ activeTab, onTabChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  const tabs = [
    { id: 'hub-performance', label: 'Hub Performance', icon: BarChart3 },
    { id: 'technician-analytics', label: 'Technician Analytics', icon: Users },
    { id: 'vehicle-tracking', label: 'Vehicle Tracking', icon: Truck },
    { id: 'challan-dashboard', label: 'Challan Dashboard', icon: FileText }
  ];

  const handleTabClick = (tabId: string) => {
    onTabChange(tabId);
    setIsOpen(false); // Close mobile menu after selection
  };

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-[1.25rem] left-3 z-30 p-2 rounded-lg bg-white border border-gray-200 shadow-sm"
        aria-label="Toggle navigation menu"
      >
        {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-gray-600 bg-opacity-50 z-20"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Navigation menu */}
      <nav className={`
        bg-white shadow-sm border-r border-gray-200 fixed z-20
        lg:w-64 lg:translate-x-0 lg:top-16
        w-[240px] top-0 h-screen transition-transform duration-300
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-4 pt-20 lg:pt-4">
          <div className="space-y-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabClick(tab.id)}
                  className={`
                    w-full flex items-center px-4 py-3 rounded-lg font-medium text-sm transition-all duration-200
                    ${activeTab === tab.id
                      ? 'bg-orange-50 text-orange-600 border-l-4 border-orange-500'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }
                  `}
                  aria-current={activeTab === tab.id ? 'page' : undefined}
                >
                  <Icon className="mr-3 h-5 w-5 flex-shrink-0" />
                  <span className="truncate">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>
    </>
  );
};