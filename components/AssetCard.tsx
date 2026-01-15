import React, { useState } from 'react';
import { Asset } from '../types';
import { Shield, BarChart3, Loader2, Check } from 'lucide-react';
import Button from './Button';

interface AssetCardProps {
  asset: Asset;
  onInvest?: (asset: Asset) => void;
  isOwned?: boolean;
}

const AssetCard: React.FC<AssetCardProps> = ({ asset, onInvest, isOwned = false }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isTransacting, setIsTransacting] = useState(false);

  const isHighRisk = asset.risk === 'High';
  const isLowRisk = asset.risk === 'Low';

  const handleInvestClick = async () => {
    if (!onInvest) return;
    setIsTransacting(true);
    // Let the parent handle the actual logic, we just show loading state briefly
    // In a real app, we'd wait for the promise to resolve
    await onInvest(asset);
    setIsTransacting(false);
  };

  return (
    <div 
      className={`relative bg-[#1f1f1f] border rounded-xl p-6 transition-all duration-300 group h-full flex flex-col ${
        isOwned 
          ? 'border-mantle-green/40 shadow-[0_0_15px_rgba(101,179,173,0.1)]' 
          : 'border-white/5 hover:shadow-xl hover:border-mantle-green/30'
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {isOwned && (
        <div className="absolute top-4 right-4 bg-mantle-green/20 text-mantle-green px-2 py-1 rounded text-xs font-bold flex items-center shadow-sm">
          <Check className="w-3 h-3 mr-1" />
          OWNED
        </div>
      )}

      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-lg transition-colors ${
          isOwned ? 'bg-mantle-green/20' : 'bg-white/5 group-hover:bg-mantle-green/10'
        }`}>
          {asset.type === 'Real Estate' ? <Shield className={`w-6 h-6 ${isOwned ? 'text-mantle-green' : 'text-mantle-green'}`} /> : 
           asset.type === 'Bond' ? <Shield className="w-6 h-6 text-blue-400" /> : 
           <BarChart3 className="w-6 h-6 text-yellow-500" />}
        </div>
        
        {!isOwned && (
          <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${
            isLowRisk ? 'bg-green-500/10 text-green-400 border-green-500/20' : 
            isHighRisk ? 'bg-red-500/10 text-red-400 border-red-500/20' : 
            'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
          }`}>
            {asset.risk} Risk
          </span>
        )}
      </div>

      <h3 className="text-lg font-bold text-white mb-1">{asset.name}</h3>
      <p className="text-gray-400 text-sm mb-4">{asset.description}</p>

      <div className="mt-auto grid grid-cols-2 gap-4 border-t border-white/5 pt-4">
        <div>
          <p className="text-xs text-gray-500 uppercase font-semibold">APY</p>
          <p className="text-lg font-bold text-mantle-green">{asset.apy}</p>
        </div>
        <div>
          <p className="text-xs text-gray-500 uppercase font-semibold">TVL</p>
          <p className="text-lg font-bold text-white">{asset.tvl}</p>
        </div>
      </div>
      
      {onInvest && !isOwned && (
        <div className="mt-4 pt-2">
          <Button 
            className="w-full" 
            variant="primary" 
            onClick={handleInvestClick}
            isLoading={isTransacting}
          >
            {isTransacting ? 'Confirming...' : 'Invest Now'}
          </Button>
        </div>
      )}
      
      {isOwned && (
        <div className="mt-4 pt-2">
           <div className="w-full py-2 rounded-md bg-mantle-green/10 text-center text-sm font-medium text-mantle-green border border-mantle-green/20">
             Active Position
           </div>
        </div>
      )}
    </div>
  );
};

export default AssetCard;