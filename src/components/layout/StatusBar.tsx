import { Wifi, Signal, Battery } from 'lucide-react';

export default function StatusBar() {
  const currentTime = new Date().toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  return (
    <div className="fixed top-0 left-0 right-0 bg-black z-[60] safe-area-top">
      <div className="flex items-center justify-between px-6 pt-safe h-11">
        <span className="text-white text-[15px] font-semibold">{currentTime}</span>

        <div className="flex items-center gap-1.5">
          <Signal className="w-4 h-4 text-white" strokeWidth={2.5} />
          <Wifi className="w-4 h-4 text-white" strokeWidth={2.5} />
          <div className="flex items-center gap-0.5">
            <Battery className="w-6 h-6 text-white" strokeWidth={2.5} />
            <span className="text-white text-xs font-medium">80</span>
          </div>
        </div>
      </div>
    </div>
  );
}
