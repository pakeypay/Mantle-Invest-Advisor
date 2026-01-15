import React from 'react';
import { ArrowRight, Layers, Lock, Zap } from 'lucide-react';

const LandingPage: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center px-4 animate-slide-up">
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="inline-block px-3 py-1 rounded-full bg-mantle-green/10 border border-mantle-green/20 mb-4">
          <span className="text-mantle-green text-sm font-semibold">Now Live on Sepolia Testnet</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6">
          Real World Assets on <span className="text-transparent bg-clip-text bg-gradient-to-r from-mantle-green to-blue-500">Mantle</span>
        </h1>
        
        <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
          Access tokenized gold, government bonds, and premium real estate backed by the security and speed of the Mantle Network.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 text-left">
          <Feature 
            icon={<Layers className="w-6 h-6 text-blue-400" />}
            title="Diverse Portfolio"
            desc="Mix traditional stability with DeFi yields."
          />
          <Feature 
            icon={<Lock className="w-6 h-6 text-mantle-green" />}
            title="Institutional Grade"
            desc="Audited contracts and verifiable reserves."
          />
          <Feature 
            icon={<Zap className="w-6 h-6 text-yellow-400" />}
            title="Instant Liquidity"
            desc="Trade RWAs with near-zero gas fees."
          />
        </div>
      </div>
    </div>
  );
};

const Feature = ({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) => (
  <div className="p-6 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
    <div className="mb-4">{icon}</div>
    <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
    <p className="text-sm text-gray-400">{desc}</p>
  </div>
);

export default LandingPage;