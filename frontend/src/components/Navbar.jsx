import { Link } from 'react-router-dom';
import { useWallet } from '../context/WalletContext';
import { Wallet, ChefHat } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import SoundSettingsPanel from './SoundSettingsPanel';

export default function Navbar() {
  const { account, connectWallet, disconnectWallet, isConnected, isConnecting } = useWallet();

  return (
    <nav className="glass-panel m-4 p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3">
          <ChefHat className="w-8 h-8 text-cyber-pink" />
          <span className="text-2xl font-bold cyber-glow">Crypto-Recipe Lab</span>
        </Link>

        <div className="flex items-center gap-4">
          <Link to="/generate" className="hover:text-cyber-pink transition-colors hidden md:block">
            Generate
          </Link>
          <Link to="/pantry" className="hover:text-cyber-pink transition-colors hidden md:block">
            Pantry
          </Link>

          {/* Theme and Sound Controls */}
          <ThemeToggle />
          <SoundSettingsPanel />

          {isConnected ? (
            <button
              onClick={disconnectWallet}
              className="cyber-button flex items-center gap-2"
            >
              <Wallet className="w-4 h-4" />
              <span className="hidden md:inline">
                {account.slice(0, 6)}...{account.slice(-4)}
              </span>
            </button>
          ) : (
            <button
              onClick={connectWallet}
              disabled={isConnecting}
              className="cyber-button flex items-center gap-2"
            >
              <Wallet className="w-4 h-4" />
              <span className="hidden md:inline">
                {isConnecting ? 'Connecting...' : 'Connect Wallet'}
              </span>
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
