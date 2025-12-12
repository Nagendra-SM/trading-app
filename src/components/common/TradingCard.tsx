import { TradingPair } from '../../types';

interface TradingCardProps {
  pair: TradingPair;
  onClick?: () => void;
}

export default function TradingCard({ pair, onClick }: TradingCardProps) {
  return (
    <button
      onClick={onClick}
      className="flex gap-2 items-center px-3 py-3 w-full text-left border-b border-gray-900 transition-colors sm:gap-3 sm:px-4 sm:py-4 hover:bg-gray-900/30 active:bg-gray-900/50 touch-manipulation"
    >
      <div className="flex overflow-hidden flex-shrink-0 justify-center items-center w-12 h-12 bg-gray-800 rounded-full">
        <div className="flex overflow-hidden justify-center items-center w-10 h-10 rounded-full">
          <div className="flex relative justify-center items-center w-full h-full bg-gradient-to-br from-blue-600 via-yellow-400 to-red-600">
            <div className="flex absolute inset-0">
              <div className="w-1/3 bg-blue-600"></div>
              <div className="w-1/3 bg-yellow-400"></div>
              <div className="w-1/3 bg-red-600"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="overflow-hidden flex-1 min-w-0">
        <div className="flex items-center gap-1 sm:gap-2 mb-0.5 sm:mb-1">
          <span className="text-[10px] xs:text-xs text-gray-500 font-normal truncate">{pair.time}</span>
        </div>
        <div className="flex gap-1 items-center sm:gap-2">
          <span className="text-sm font-medium text-white truncate xs:text-base">{pair.pair}</span>
          <span className="text-[10px] xs:text-xs text-[#00FF00] font-normal whitespace-nowrap">
            +{pair.change} (+{pair.changePercent}%)
          </span>
        </div>
      </div>

      <div className="flex flex-shrink-0 gap-3 text-right sm:gap-6">
        <div className="flex flex-col">
          <span
            className={`text-sm xs:text-base font-medium ${
              pair.leftColor === 'red' ? 'text-[#FF0000]' : 'text-[#00FF00]'
            } whitespace-nowrap`}
          >
            {Math.floor(pair.priceLeft)}
            <span
              className={pair.leftColor === 'red' ? 'text-[#FF0000]' : 'text-[#00FF00]'}
            >
              {pair.priceLeft.toString().split('.')[1]?.substring(0, 6) || ''}
            </span>
          </span>
          <span className="text-[10px] xs:text-xs text-gray-500 font-normal">
            L:{pair.lowValue}
          </span>
        </div>

        <div className="flex flex-col">
          <span
            className={`text-sm xs:text-base font-medium ${
              pair.rightColor === 'red' ? 'text-[#FF0000]' : 'text-[#00FF00]'
            } whitespace-nowrap`}
          >
            {Math.floor(pair.priceRight)}
            <span
              className={pair.rightColor === 'red' ? 'text-[#FF0000]' : 'text-[#00FF00]'}
            >
              {pair.priceRight.toString().split('.')[1]?.substring(0, 6) || ''}
            </span>
          </span>
          <span className="text-[10px] xs:text-xs text-gray-500 font-normal">
            H:{pair.highValue}
          </span>
        </div>
      </div>
    </button>
  );
}
