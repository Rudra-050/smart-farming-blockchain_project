function PredictionPage({ account, contract, latestPrediction, setStatus }) {
  const handleStoreOnChain = async () => {
    if (!latestPrediction) {
      setStatus('Generate a prediction first on Input page.');
      return;
    }

    if (!account || !contract) {
      setStatus('Connect wallet before storing data on blockchain.');
      return;
    }

    try {
      setStatus('Submitting prediction to blockchain...');
      const tx = await contract.storePrediction(
        Math.round(latestPrediction.input.temperature),
        Math.round(latestPrediction.input.humidity),
        latestPrediction.input.soilType,
        latestPrediction.crop,
        Number(latestPrediction.confidence)
      );
      await tx.wait();
      setStatus('Prediction stored on blockchain successfully.');
    } catch (error) {
      setStatus(error.reason || error.message || 'Failed to store on blockchain.');
    }
  };

  return (
    <section className="card page">
      <h2>Prediction Page</h2>

      {!latestPrediction ? (
        <p>No prediction yet. Go to Input page first.</p>
      ) : (
        <div className="prediction-box">
          <h3>Recommended Crop: {latestPrediction.crop}</h3>
          <p>Confidence: {latestPrediction.confidence}%</p>
          <p>Temperature: {latestPrediction.input.temperature}°C</p>
          <p>Humidity: {latestPrediction.input.humidity}%</p>
          <p>Soil: {latestPrediction.input.soilType}</p>
          <button onClick={handleStoreOnChain}>Store Prediction on Blockchain</button>
        </div>
      )}
    </section>
  );
}

export default PredictionPage;
