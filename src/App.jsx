import React from 'react';
import { useApp } from './context/AppContext';
import WebLayout from './components/Common/WebLayout';

// Onboarding Steps
import Step01_Login from './components/Onboarding/Step01_Login';
import Step02_StoreInfo from './components/Onboarding/Step02_StoreInfo';
import Step03_DataSync from './components/Onboarding/Step03_DataSync';
import Step04_Complete from './components/Onboarding/Step04_Complete';

// Main Tabs
import HomeDashboard from './components/Home/HomeDashboard';
import SalesForecast from './components/Forecast/SalesForecast';
import InventoryUpload from './components/Inventory/InventoryUpload';
import InventoryResult from './components/Inventory/InventoryResult';
import MarketingFlow from './components/Marketing/MarketingFlow';
import MoreSettings from './components/More/MoreSettings';

export default function App() {
  const { appMode, onboardingStep, activeTab, inventoryStep } = useApp();

  // Render Onboarding Views
  const renderOnboarding = () => {
    switch (onboardingStep) {
      case 1:
        return <Step01_Login />;
      case 2:
        return <Step02_StoreInfo />;
      case 3:
        return <Step03_DataSync />;
      case 4:
        return <Step04_Complete />;
      default:
        return <Step01_Login />;
    }
  };

  // Render Main Service Tabs
  const renderMainTab = () => {
    switch (activeTab) {
      case 'home':
        return <HomeDashboard />;
      case 'forecast':
        return <SalesForecast />;
      case 'inventory':
        return inventoryStep === 'upload' ? <InventoryUpload /> : <InventoryResult />;
      case 'marketing':
        return <MarketingFlow />;
      case 'more':
        return <MoreSettings />;
      default:
        return <HomeDashboard />;
    }
  };

  return (
    <WebLayout>
      {appMode === 'onboarding' ? (
        <div className="w-full">
          {renderOnboarding()}
        </div>
      ) : (
        <div className="w-full">
          {renderMainTab()}
        </div>
      )}
    </WebLayout>
  );
}
