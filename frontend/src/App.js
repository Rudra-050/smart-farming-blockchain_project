import { useMemo, useState } from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import InputPage from './pages/InputPage';
import PredictionPage from './pages/PredictionPage';
import HistoryPage from './pages/HistoryPage';
import { connectWallet, ensureSepolia, getContract } from './utils/contract';

function App() {
  const [account, setAccount] = useState('');
  const [contract, setContract] = useState(null);
  const [status, setStatus] = useState('Connect wallet and AI backend to start.');
  const [latestPrediction, setLatestPrediction] = useState(null);

  const shortAddress = useMemo(() => {
    if (!account) {
      return 'Not connected';
    }
    return `${account.slice(0, 6)}...${account.slice(-4)}`;
  }, [account]);

  const handleConnect = async () => {
    try {
      setStatus('Connecting MetaMask...');
      await ensureSepolia();
      const walletAddress = await connectWallet();
      const instance = await getContract();
      setAccount(walletAddress);
      setContract(instance);
      setStatus('Wallet connected on Sepolia.');
    } catch (error) {
      setStatus(error.message || 'Wallet connection failed');
    }
  };

  return (
    <div className="app-shell">
      <header className="topbar card">
        <div>
          <h1>AI Smart Farming + Blockchain</h1>
          <p>Predict crops with AI and record every prediction on-chain.</p>
        </div>
        <div className="wallet-info">
          <span>{shortAddress}</span>
          <button onClick={handleConnect}>{account ? 'Reconnect' : 'Connect Wallet'}</button>
        </div>
      </header>

      <nav className="navbar card">
        <Link to="/">Home</Link>
        <Link to="/input">Input</Link>
        <Link to="/prediction">Prediction</Link>
        <Link to="/history">History</Link>
      </nav>

      <p className="status">{status}</p>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/input"
          element={
            <InputPage setStatus={setStatus} setLatestPrediction={setLatestPrediction} />
          }
        />
        <Route
          path="/prediction"
          element={
            <PredictionPage
              account={account}
              contract={contract}
              latestPrediction={latestPrediction}
              setStatus={setStatus}
            />
          }
        />
        <Route path="/history" element={<HistoryPage account={account} contract={contract} />} />
      </Routes>
    </div>
  );
}

export default App;
