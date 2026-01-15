export interface Asset {
  id: string;
  name: string;
  symbol: string;
  apy: string;
  tvl: string;
  risk: 'Low' | 'Medium' | 'High';
  description: string;
  type: 'Bond' | 'Commodity' | 'Real Estate';
}

export type WalletStatus = 'disconnected' | 'connecting' | 'connected';

export interface Source {
  title: string;
  uri: string;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  isThinking?: boolean;
  sources?: Source[];
}