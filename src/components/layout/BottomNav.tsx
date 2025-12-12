import { Home, TrendingUp, Clock, User } from 'lucide-react';
import { NavItemType } from '../../types';

interface BottomNavProps {
  activeItem: NavItemType;
  onItemClick: (item: NavItemType) => void;
}

export default function BottomNav({ activeItem, onItemClick }: BottomNavProps) {
  const navItems = [
    { name: 'Home' as NavItemType, icon: Home, label: 'Home' },
    { name: 'Trade' as NavItemType, icon: TrendingUp, label: 'Trade' },
    { name: 'History' as NavItemType, icon: Clock, label: 'History' },
    { name: 'Profile' as NavItemType, icon: User, label: 'Profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-black border-t border-gray-900 safe-area-bottom z-50">
      <div className="flex items-center justify-around px-2 pb-safe">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeItem === item.name;

          return (
            <button
              key={item.name}
              onClick={() => onItemClick(item.name)}
              className="flex flex-col items-center justify-center py-2 px-4 min-w-[70px] touch-manipulation active:opacity-70 transition-opacity"
              aria-label={item.label}
              aria-current={isActive ? 'page' : undefined}
            >
              <Icon
                className={`w-6 h-6 mb-1 ${
                  isActive ? 'text-[#00FF00]' : 'text-gray-500'
                }`}
                strokeWidth={2}
              />
              <span
                className={`text-xs font-medium ${
                  isActive ? 'text-[#00FF00]' : 'text-gray-500'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
