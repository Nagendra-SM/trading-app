import { TabType } from '../../types';

interface TabsProps {
  tabs: readonly TabType[];
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export default function Tabs({ tabs, activeTab, onTabChange }: TabsProps) {
  return (
    <div className="flex items-center gap-6 px-4 overflow-x-auto scrollbar-hide border-b border-gray-900">
      {tabs.map((tab) => {
        const isActive = activeTab === tab;
        return (
          <button
            key={tab}
            onClick={() => onTabChange(tab)}
            className={`py-4 text-sm font-medium whitespace-nowrap touch-manipulation transition-colors relative ${
              isActive ? 'text-white' : 'text-gray-500'
            }`}
            aria-current={isActive ? 'page' : undefined}
          >
            {tab}
            {isActive && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-white" />
            )}
          </button>
        );
      })}
    </div>
  );
}
