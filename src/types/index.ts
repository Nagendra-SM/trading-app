export interface TradingPair {
  id: string;
  time: string;
  pair: string;
  flagCode: string;
  change: number;
  changePercent: number;
  priceLeft: number;
  priceRight: number;
  lowValue: number;
  highValue: number;
  leftColor: 'red' | 'green';
  rightColor: 'red' | 'green';
}

export type TabType = 'Favourites' | 'Forex' | 'Crypto' | 'Indices' | 'Deriv';

export type NavItemType = 'Home' | 'Trade' | 'History' | 'Profile';
