import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { WalletProvider } from './context/WalletContext';
import { ThemeProvider } from './context/ThemeContext';
import { SoundProvider } from './context/SoundContext';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Generate from './pages/Generate';
import RecipeResult from './pages/RecipeResult';
import Pantry from './pages/Pantry';
import NFTViewer from './pages/NFTViewer';

function AppContent() {
  useKeyboardShortcuts();
  
  return (
    <div className="min-h-screen bg-cyber-darker">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/generate" element={<Generate />} />
        <Route path="/recipe/:id" element={<RecipeResult />} />
        <Route path="/pantry" element={<Pantry />} />
        <Route path="/nft/:id" element={<NFTViewer />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <SoundProvider>
        <WalletProvider>
          <Router>
            <AppContent />
          </Router>
        </WalletProvider>
      </SoundProvider>
    </ThemeProvider>
  );
}

export default App;
