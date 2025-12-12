import { TradingPair, TabType } from '../types';

const createPair = (
  id: string,
  pair: string,
  change: number,
  changePercent: number,
  priceLeft: number,
  priceRight: number,
  leftColor: 'red' | 'green',
  rightColor: 'red' | 'green'
): TradingPair => ({
  id,
  time: '15:00:00',
  pair,
  flagCode: 'RO',
  change,
  changePercent,
  priceLeft,
  priceRight,
  lowValue: Math.floor(priceLeft * 0.98),
  highValue: priceRight * 1.02,
  leftColor,
  rightColor,
});

const FAVOURITES_DATA: TradingPair[] = [
  createPair('fav-1', 'EUR/USD', 45, 32.5, 1.0856, 1.0862, 'green', 'green'),
  createPair('fav-2', 'GBP/USD', 28, 18.9, 1.2743, 1.2748, 'red', 'green'),
  createPair('fav-3', 'USD/JPY', 52, 41.2, 149.85, 149.92, 'green', 'red'),
];

const FOREX_DATA: TradingPair[] = [
  createPair('forex-1', 'EUR/GBP', 30, 23.2, 1478.256369, 1478.256369, 'red', 'green'),
  createPair('forex-2', 'EUR/GBP', 30, 23.2, 1478.256369, 1478.256369, 'green', 'green'),
  createPair('forex-3', 'EUR/GBP', 30, 23.2, 1478.256369, 1478.256369, 'green', 'red'),
  createPair('forex-4', 'EUR/GBP', 30, 23.2, 1478.256369, 1478.256369, 'red', 'green'),
  createPair('forex-5', 'EUR/GBP', 30, 23.2, 1478.256369, 1478.256369, 'red', 'green'),
  createPair('forex-6', 'EUR/GBP', 30, 23.2, 1478.256369, 1478.256369, 'green', 'green'),
  createPair('forex-7', 'EUR/GBP', 30, 23.2, 1478.256369, 1478.256369, 'green', 'red'),
  createPair('forex-8', 'EUR/GBP', 30, 23.2, 1478.256369, 1478.256369, 'green', 'red'),
  createPair('forex-9', 'EUR/GBP', 30, 23.2, 1478.256369, 1478.256369, 'red', 'green'),
  createPair('forex-10', 'EUR/GBP', 30, 23.2, 1478.256369, 1478.256369, 'red', 'green'),
  createPair('forex-11', 'EUR/GBP', 30, 23.2, 1478.256369, 1478.256369, 'red', 'green'),
];

const CRYPTO_DATA: TradingPair[] = [
  createPair('crypto-1', 'BTC/USD', 150, 5.2, 42850.50, 42952.75, 'green', 'green'),
  createPair('crypto-2', 'ETH/USD', 89, 4.8, 2285.30, 2295.60, 'green', 'red'),
  createPair('crypto-3', 'BNB/USD', 65, 3.2, 612.45, 618.90, 'red', 'green'),
  createPair('crypto-4', 'XRP/USD', 23, 2.1, 2.45, 2.48, 'green', 'green'),
  createPair('crypto-5', 'ADA/USD', 15, 1.8, 0.98, 1.02, 'red', 'red'),
  createPair('crypto-6', 'SOL/USD', 95, 6.5, 189.30, 195.60, 'green', 'green'),
];

const INDICES_DATA: TradingPair[] = [
  createPair('indices-1', 'SPX500', 280, 5.3, 5847.23, 5865.45, 'green', 'green'),
  createPair('indices-2', 'UK100', 125, 4.2, 8234.50, 8256.75, 'red', 'green'),
  createPair('indices-3', 'DE40', 95, 3.8, 17890.20, 17920.50, 'green', 'red'),
  createPair('indices-4', 'NQ100', 320, 6.1, 18945.30, 19025.60, 'green', 'green'),
  createPair('indices-5', 'VIX', 18, 2.5, 18.45, 19.20, 'red', 'red'),
];

const DERIV_DATA: TradingPair[] = [
  createPair('deriv-1', 'OIL/USD', 125, 4.5, 78.50, 79.25, 'green', 'green'),
  createPair('deriv-2', 'GOLD/USD', 85, 3.2, 2045.30, 2052.60, 'red', 'green'),
  createPair('deriv-3', 'SILVER/USD', 45, 2.8, 24.50, 25.10, 'green', 'red'),
  createPair('deriv-4', 'NG/USD', 65, 3.5, 2.85, 2.95, 'red', 'red'),
  createPair('deriv-5', 'WHEAT/USD', 35, 2.1, 545.25, 558.75, 'green', 'green'),
];

const TAB_DATA: Record<TabType, TradingPair[]> = {
  'Favourites': FAVOURITES_DATA,
  'Forex': FOREX_DATA,
  'Crypto': CRYPTO_DATA,
  'Indices': INDICES_DATA,
  'Deriv': DERIV_DATA,
};

export const getTradingPairsForTab = (tab: TabType): TradingPair[] => {
  return TAB_DATA[tab] || FOREX_DATA;
};

export const TABS = ['Favourites', 'Forex', 'Crypto', 'Indices', 'Deriv'] as const;

export const NAV_ITEMS = ['Home', 'Trade', 'History', 'Profile'] as const;
