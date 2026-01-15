import React, { useState } from 'react';
import Header from './components/Header';
import LandingPage from './components/LandingPage';
import Dashboard from './components/Dashboard';
import { WalletStatus, Asset } from './types';
import { CheckCircle2, Loader2 } from 'lucide-react';

const App: React.FC = () => {
  const [walletStatus, setWalletStatus] = useState<WalletStatus>('disconnected');
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  
  // Toast State
  const [toastConfig, setToastConfig] = useState<{show: boolean, title: string, message: string, type: 'success' | 'loading'}>({
    show: false,
    title: '',
    message: '',
    type: 'success'
  });

  // Portfolio State
  const [portfolio, setPortfolio] = useState<Asset[]>([]);

  const showToast = (title: string, message: string, type: 'success' | 'loading' = 'success') => {
    setToastConfig({ show: true, title, message, type });
    if (type === 'success') {
      setTimeout(() => setToastConfig(prev => ({ ...prev, show: false })), 4000);
    }
  };

  const handleConnect = () => {
    if (walletStatus === 'connected') return;

    setWalletStatus('connecting');

    // Simulate Network Delay
    setTimeout(() => {
      setWalletStatus('connected');
      setWalletAddress('0x71...39A');
      showToast('Wallet Connected', 'Successfully connected to Mantle Network.');
    }, 1500);
  };

  const handleInvest = async (asset: Asset) => {
    // Prevent duplicate investment for this prototype
    if (portfolio.some(p => p.id === asset.id)) return;

    // Show Loading Toast
    showToast('Confirming Transaction', 'Please sign the transaction in your wallet...', 'loading');

    // Simulate Transaction Delay (2 seconds)
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Update Portfolio
    setPortfolio(prev => [...prev, asset]);
    
    // Show Success Toast
    showToast('Transaction Confirmed', `Successfully purchased ${asset.symbol} on Mantle.`);
  };

  return (
    <div className="min-h-screen bg-[#111] text-[#f3f3f3] font-sans selection:bg-mantle-green/30">
      <Header 
        walletStatus={walletStatus} 
        onConnect={handleConnect} 
        walletAddress={walletAddress}
      />

      <main className="pt-24 px-6 max-w-7xl mx-auto min-h-screen">
        {walletStatus === 'connected' ? (
          <Dashboard portfolio={portfolio} onInvest={handleInvest} />
        ) : (
          <LandingPage />
        )}
      </main>

      {/* Dynamic Toast Notification */}
      {toastConfig.show && (
        <div className="fixed bottom-6 right-6 z-50 animate-slide-up">
          <div className="bg-[#1f1f1f] border border-mantle-green/30 text-white px-4 py-3 rounded-lg shadow-2xl shadow-mantle-green/10 flex items-center space-x-3 min-w-[300px]">
            <div className="bg-mantle-green/10 p-1 rounded-full">
              {toastConfig.type === 'loading' ? (
                 <Loader2 className="w-5 h-5 text-mantle-green animate-spin" />
              ) : (
                 <CheckCircle2 className="w-5 h-5 text-mantle-green" />
              )}
            </div>
            <div>
              <p className="font-semibold text-sm">{toastConfig.title}</p>
              <p className="text-xs text-gray-400">{toastConfig.message}</p>
            </div>
          </div>
        </div>
      )}
      
      {/* Background ambient glow */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-mantle-green/5 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[150px]"></div>
      </div>
    </div>
  );
};

export default App;