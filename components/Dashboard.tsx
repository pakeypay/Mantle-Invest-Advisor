import React from 'react';
import AssetCard from './AssetCard';
import AIChat from './AIChat';
import { Asset } from '../types';
import { Wallet } from 'lucide-react';

const MOCK_ASSETS: Asset[] = [
  {
    id: '1',
    name: 'Mantle Gold (mGold)',
    symbol: 'mGOLD',
    apy: '5.2%',
    tvl: '$12.4M',
    risk: 'Low',
    description: 'Tokenized gold backed 1:1 by physical bars stored in Swiss vaults.',
    type: 'Commodity'
  },
  {
    id: '2',
    name: 'Mantle Treasury Bond',
    symbol: 'mT-BILL',
    apy: '4.8%',
    tvl: '$45.2M',
    risk: 'Low',
    description: 'Short-term US Treasury bills providing stable, risk-free yield.',
    type: 'Bond'
  },
  {
    id: '3',
    name: 'NYC Commercial Estate',
    symbol: 'RE-NYC',
    apy: '8.5%',
    tvl: '$8.1M',
    risk: 'Medium',
    description: 'Fractional ownership in a prime commercial building in Manhattan.',
    type: 'Real Estate'
  }
];

interface DashboardProps {
  portfolio: Asset[];
  onInvest: (asset: Asset) => Promise<void>;
}

const Dashboard: React.FC<DashboardProps> = ({ portfolio, onInvest }) => {
  // Filter out assets that are already in portfolio to show them differently or just mark them
  // For this prototype, we will duplicate them in the market list but mark as owned if applicable
  // or hide them from market if bought? Let's just mark them as owned in the market list for clarity.

  const isOwned = (assetId: string) => portfolio.some(p => p.id === assetId);

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      
      {/* Portfolio Section */}
      {portfolio.length > 0 && (
        <div className="space-y-4 animate-slide-up">
           <div className="flex items-center space-x-2">
            <Wallet className="w-5 h-5 text-mantle-green" />
            <h2 className="text-2xl font-bold text-white">Your Portfolio</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolio.map((asset) => (
              <div key={`portfolio-${asset.id}`} className="h-full">
                <AssetCard asset={asset} isOwned={true} />
              </div>
            ))}
          </div>
          <div className="w-full h-px bg-white/10 my-8"></div>
        </div>
      )}

      <div className="flex flex-col md:flex-row gap-8">
        {/* Left Column: Assets */}
        <div className="flex-1 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-white">Market Overview</h2>
            <button className="text-sm text-mantle-green hover:underline">View all markets</button>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {MOCK_ASSETS.map((asset) => (
              <div key={asset.id} className="h-full">
                <AssetCard 
                  asset={asset} 
                  onInvest={onInvest}
                  isOwned={isOwned(asset.id)}
                />
              </div>
            ))}
             {/* Placeholder for "Coming Soon" */}
             <div className="border border-white/5 border-dashed rounded-xl p-6 flex flex-col items-center justify-center text-center text-gray-500 hover:border-white/20 transition-colors min-h-[280px]">
                <span className="text-4xl mb-2 opacity-20">+</span>
                <p>New RWA assets launching soon</p>
             </div>
          </div>
        </div>

        {/* Right Column: AI Chat */}
        <div className="w-full md:w-[380px] lg:w-[420px] flex-shrink-0">
          <h2 className="text-2xl font-bold text-white mb-6">AI Insight</h2>
          <div className="sticky top-24">
            <AIChat />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;