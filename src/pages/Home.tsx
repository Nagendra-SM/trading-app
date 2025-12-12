import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import Header from '../components/layout/Header';
import StatusBar from '../components/layout/StatusBar';
import Sidebar from '../components/layout/Sidebar';
import Tabs from '../components/common/Tabs';
import TradingCard from '../components/common/TradingCard';
import { getTradingPairsForTab, TABS } from '../constants';
import { TabType } from '../types';

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabType>('Forex');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const tradingPairs = getTradingPairsForTab(activeTab);

  const handleMenuClick = () => {
    setIsSidebarOpen(true);
  };

  const handleFilterClick = () => {
    console.log('Filter clicked');
  };

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
  };


  const handleTradingPairClick = (pairId: string) => {
    console.log('Trading pair clicked:', pairId);
  };

  const handleMoreAction = (action: string) => {
  console.log('Menu action:', action);
  // Handle different actions here
  switch (action) {
    case 'settings':
      // Open settings
      break;
    case 'notifications':
      // Open notifications
      break;
    case 'support':
      // Open support
      break;
    default:
      break;
  }
};

  return (
    <div className="min-h-screen text-white bg-black">
      <StatusBar />

      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      <div className="pt-11">
        <Header onMenuClick={handleMenuClick} onFilterClick={handleFilterClick} onMoreAction={handleMoreAction} />
      </div>

      <main className="pt-[60px] pb-[80px]">
        <Tabs tabs={TABS} activeTab={activeTab} onTabChange={handleTabChange} />

        <div className="overflow-y-auto">
          {tradingPairs.map((pair) => (
            <TradingCard
              key={pair.id}
              pair={pair}
              onClick={() => handleTradingPairClick(pair.id)}
            />
          ))}
        </div>
      </main>

    </div>
  );
}
