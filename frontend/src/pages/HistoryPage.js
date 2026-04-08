import { useEffect, useState } from 'react';
import { parsePrediction } from '../utils/contract';

function HistoryPage({ account, contract }) {
  const [records, setRecords] = useState([]);
  const [error, setError] = useState('');

  const loadHistory = async () => {
    if (!account || !contract) {
      return;
    }

    try {
      const entries = await contract.getMyPredictions();
      const parsed = entries.map(parsePrediction).sort((a, b) => b.timestamp - a.timestamp);
      setRecords(parsed);
      setError('');
    } catch (loadError) {
      setError(loadError.message || 'Failed to load history');
    }
  };

  useEffect(() => {
    loadHistory();
  }, [account, contract]);

  return (
    <section className="card page">
      <h2>History Page</h2>
      <p>On-chain prediction history for connected wallet.</p>
      {error && <p className="error">{error}</p>}

      <button onClick={loadHistory} disabled={!account || !contract}>
        Refresh History
      </button>

      <div className="history-grid">
        {records.length === 0 ? (
          <p className="muted">No prediction records found yet.</p>
        ) : (
          records.map((item, index) => (
            <article className="history-card" key={`${item.timestamp}-${index}`}>
              <h3>{item.recommendedCrop}</h3>
              <p>Confidence: {item.confidence}%</p>
              <p>Temp: {item.temperature}°C</p>
              <p>Humidity: {item.humidity}%</p>
              <p>Soil: {item.soilType}</p>
              <p className="muted">{new Date(item.timestamp * 1000).toLocaleString()}</p>
            </article>
          ))
        )}
      </div>
    </section>
  );
}

export default HistoryPage;
