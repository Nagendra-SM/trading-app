import { X } from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const menuItems = [
  { label: 'Home', icon: '🏠' },
  { label: 'Portfolio', icon: '📊' },
  { label: 'Watchlist', icon: '⭐' },
  { label: 'Settings', icon: '⚙️' },
  { label: 'Help', icon: '❓' },
  { label: 'Logout', icon: '🚪' },
];

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <>
      {isOpen && (
        <button
          onClick={onClose}
          className="fixed inset-0 bg-black/40 z-40 touch-manipulation"
          aria-label="Close menu"
        />
      )}

      <aside
        className={`fixed left-0 top-0 bottom-0 w-64 bg-gray-950 border-r border-gray-800 z-50 transform transition-transform duration-300 ease-out safe-area-top ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-4 pt-4 pb-6 border-b border-gray-800">
          <span className="text-white text-lg font-bold">Trading App</span>
          <button
            onClick={onClose}
            className="p-1 -mr-1 touch-manipulation active:opacity-70 transition-opacity"
            aria-label="Close"
          >
            <X className="w-5 h-5 text-white" strokeWidth={2.5} />
          </button>
        </div>

        <nav className="px-2 py-4">
          {menuItems.map((item) => (
            <button
              key={item.label}
              onClick={onClose}
              className="w-full flex items-center gap-3 px-3 py-3 mb-1 text-white hover:bg-gray-800 active:bg-gray-700 rounded-lg transition-colors touch-manipulation text-left"
            >
              <span className="text-xl">{item.icon}</span>
              <span className="text-sm font-medium">{item.label}</span>
            </button>
          ))}
        </nav>
      </aside>
    </>
  );
}
