import { useState } from 'react';
import { predictCrop } from '../utils/api';

function InputPage({ setStatus, setLatestPrediction }) {
  const [temperature, setTemperature] = useState('');
  const [humidity, setHumidity] = useState('');
  const [soilType, setSoilType] = useState('loamy');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (temperature === '' || humidity === '') {
      setStatus('Temperature and humidity are required.');
      return;
    }

    try {
      setLoading(true);
      setStatus('Requesting AI prediction...');

      const response = await predictCrop({
        temperature: Number(temperature),
        humidity: Number(humidity),
        soilType,
      });

      setLatestPrediction(response);
      setStatus('Prediction generated. Visit Prediction page to store it on-chain.');
    } catch (error) {
      setStatus(error.message || 'Prediction failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="card page">
      <h2>Input Page</h2>
      <form className="form" onSubmit={handleSubmit}>
        <label htmlFor="temperature">Temperature (°C)</label>
        <input
          id="temperature"
          type="number"
          value={temperature}
          onChange={(event) => setTemperature(event.target.value)}
          placeholder="28"
        />

        <label htmlFor="humidity">Humidity (%)</label>
        <input
          id="humidity"
          type="number"
          value={humidity}
          onChange={(event) => setHumidity(event.target.value)}
          placeholder="74"
        />

        <label htmlFor="soilType">Soil Type</label>
        <select id="soilType" value={soilType} onChange={(event) => setSoilType(event.target.value)}>
          <option value="clay">Clay</option>
          <option value="sandy">Sandy</option>
          <option value="loamy">Loamy</option>
          <option value="silty">Silty</option>
          <option value="peaty">Peaty</option>
        </select>

        <button type="submit" disabled={loading}>
          {loading ? 'Predicting...' : 'Predict Crop'}
        </button>
      </form>
    </section>
  );
}

export default InputPage;
