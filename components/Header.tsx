import React from 'react';
import { Wallet, Globe, ShieldCheck } from 'lucide-react';
import Button from './Button';
import { WalletStatus } from '../types';

interface HeaderProps {
  walletStatus: WalletStatus;
  onConnect: () => void;
  walletAddress: string | null;
}

const Header: React.FC<HeaderProps> = ({ walletStatus, onConnect, walletAddress }) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 acrylic border-b border-white/5 h-16">
      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
        {/* Logo Area */}
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-mantle-green rounded-lg flex items-center justify-center shadow-lg shadow-mantle-green/20">
            <span className="text-black font-bold text-lg">M</span>
          </div>
          <h1 className="text-xl font-semibold tracking-tight text-white">
            Mantle <span className="text-mantle-green font-light">RWA Insight</span>
          </h1>
        </div>

        {/* Right Actions */}
        <div className="flex items-center space-x-4">
          {walletStatus === 'connected' && (
            <div className="hidden md:flex items-center px-3 py-1.5 rounded-full bg-[#1f1f1f] border border-[#333] shadow-sm animate-fade-in">
              <div className="w-2 h-2 rounded-full bg-green-500 mr-2 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div>
              <span className="text-xs font-medium text-gray-300">Mantle Sepolia Testnet</span>
            </div>
          )}

          {walletStatus === 'connected' ? (
            <div className="flex items-center space-x-2 bg-[#1f1f1f] border border-[#333] rounded-md px-4 py-2 hover:bg-[#252525] transition-colors cursor-default shadow-sm">
              <ShieldCheck className="w-4 h-4 text-mantle-green" />
              <span className="text-sm font-mono text-white">{walletAddress}</span>
            </div>
          ) : (
            <Button 
              onClick={onConnect} 
              isLoading={walletStatus === 'connecting'}
              variant="primary"
            >
              {walletStatus === 'connecting' ? 'Connecting to Mantle...' : 'Connect Wallet'}
            </Button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;