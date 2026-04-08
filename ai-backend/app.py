from flask import Flask, jsonify, request
from flask_cors import CORS

from model import CropPredictor

app = Flask(__name__)
CORS(app)
predictor = CropPredictor()
predictor.train()


@app.get('/health')
def health_check():
    return jsonify({'status': 'ok'})


@app.post('/predict')
def predict_crop():
    payload = request.get_json(silent=True) or {}

    try:
        temperature = float(payload.get('temperature'))
        humidity = float(payload.get('humidity'))
    except (TypeError, ValueError):
        return jsonify({'error': 'Temperature and humidity must be numbers'}), 400

    soil_type = str(payload.get('soilType', '')).strip()
    if not soil_type:
        return jsonify({'error': 'Soil type is required'}), 400

    result = predictor.predict(temperature=temperature, humidity=humidity, soil_type=soil_type)

    return jsonify(
        {
            'crop': result.crop,
            'confidence': result.confidence,
            'input': {
                'temperature': temperature,
                'humidity': humidity,
                'soilType': soil_type,
            },
        }
    )


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
