function Home() {
  return (
    <section className="card page">
      <h2>Home</h2>
      <p>
        This system combines machine learning crop recommendation with blockchain traceability.
        Enter farm conditions, receive an AI recommendation, and store it permanently on Ethereum.
      </p>
      <div className="feature-grid">
        <div className="feature-card">
          <h3>AI Prediction</h3>
          <p>Model predicts suitable crops from temperature, humidity, and soil data.</p>
        </div>
        <div className="feature-card">
          <h3>Blockchain Traceability</h3>
          <p>Every prediction can be saved on-chain for transparent, tamper-proof records.</p>
        </div>
      </div>
    </section>
  );
}

export default Home;
