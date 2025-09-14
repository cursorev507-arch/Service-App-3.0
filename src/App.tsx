import { useState } from 'react';
import { Header } from './components/Layout/Header';
import { Navigation } from './components/Layout/Navigation';
import { HubPerformanceDashboard } from './components/Dashboard/HubPerformanceDashboard';
import PWAInstallPrompt from './components/PWA/PWAInstallPrompt';
import PWAUpdateNotification from './components/PWA/PWAUpdateNotification';

function App() {
  const [activeTab, setActiveTab] = useState('hub-performance');
  const [isLoading, setIsLoading] = useState(false);

  const handleRefresh = async () => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsLoading(false);
  };

  const handleDownloadReport = () => {
    // This will be handled by the individual dashboard components
    console.log('Download report triggered from header');
  };

  const renderActiveComponent = () => {
    switch (activeTab) {
      case 'hub-performance':
        return <HubPerformanceDashboard />;
      case 'technician-analytics':
        return (
          <div className="min-h-screen bg-gray-50 ml-64 flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Technician Analytics</h2>
              <p className="text-gray-600">Coming Soon - Detailed technician performance analytics</p>
            </div>
          </div>
        );
      case 'vehicle-tracking':
        return (
          <div className="min-h-screen bg-gray-50 ml-64 flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Vehicle Tracking</h2>
              <p className="text-gray-600">Coming Soon - Real-time vehicle location and status tracking</p>
            </div>
          </div>
        );
      case 'challan-dashboard':
        return (
          <div className="min-h-screen bg-gray-50 ml-64 flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Challan Dashboard</h2>
              <p className="text-gray-600">Coming Soon - Challan management and tracking system</p>
            </div>
          </div>
        );
      default:
        return <HubPerformanceDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <Header 
        onDownloadReport={handleDownloadReport}
        onRefresh={handleRefresh}
        isLoading={isLoading}
      />
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
      {renderActiveComponent()}
      
      {/* PWA Components */}
      <PWAInstallPrompt />
      <PWAUpdateNotification />
    </div>
  );
}

export default App;