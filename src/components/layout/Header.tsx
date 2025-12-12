import { Menu, Filter, MoreVertical } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

interface HeaderProps {
  onMenuClick?: () => void;
  onFilterClick?: () => void;
  onMoreAction?: (action: string) => void;
}

export default function Header({ onMenuClick, onFilterClick, onMoreAction }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleMoreClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsMenuOpen(!isMenuOpen);
  };

  const handleMenuAction = (action: string) => {
    setIsMenuOpen(false);
    onMoreAction?.(action);
  };

  const menuItems = [
    { label: 'Settings', action: 'settings' },
    { label: 'Notifications', action: 'notifications' },
    { label: 'Help & Support', action: 'support' },
  ];

  return (
    <header className="fixed top-0 right-0 left-0 z-50 bg-black">
      <div className="flex relative justify-between items-center px-4 pt-3 pb-4">
        {/* Left side - Menu button */}
        <button
          onClick={onMenuClick}
          className="p-1 -ml-1 transition-opacity touch-manipulation active:opacity-70"
          aria-label="Menu"
        >
          <Menu className="w-6 h-6 text-white bg-white" strokeWidth={2.5} />
        </button>

        {/* Right side - Filter and More buttons */}
        <div className="flex items-center space-x-4">
          <button
            onClick={onFilterClick}
            className="p-1 transition-opacity touch-manipulation active:opacity-70"
            aria-label="Filter"
          >
            <Filter className="w-5 h-5 text-white" strokeWidth={2.5} />
          </button>

          <div className="relative" ref={menuRef}>
            <button
              onClick={handleMoreClick}
              className="p-1 -mr-1 transition-opacity touch-manipulation active:opacity-70"
              aria-label="More options"
              aria-expanded={isMenuOpen}
            >
              <MoreVertical className="w-5 h-5 text-white" strokeWidth={2.5} />
            </button>

            {/* Dropdown menu */}
            {isMenuOpen && (
              <div className="overflow-hidden absolute right-0 z-50 mt-2 w-48 bg-gray-800 rounded-lg border border-gray-700 shadow-lg">
                {menuItems.map((item) => (
                  <button
                    key={item.action}
                    onClick={() => handleMenuAction(item.action)}
                    className="px-4 py-3 w-full text-sm text-left text-white transition-colors hover:bg-gray-700"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
