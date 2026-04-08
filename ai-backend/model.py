from dataclasses import dataclass
from typing import List, Tuple

import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import LabelEncoder


@dataclass
class CropPredictionResult:
    crop: str
    confidence: int


class CropPredictor:
    def __init__(self) -> None:
        self.model = RandomForestClassifier(n_estimators=150, random_state=42)
        self.encoder = LabelEncoder()
        self._trained = False

    def _build_training_data(self) -> Tuple[np.ndarray, np.ndarray]:
        # Features: [temperature, humidity, soil_code]
        data: List[List[float]] = [
            [18, 70, 0], [21, 75, 0], [24, 80, 0],
            [27, 55, 1], [30, 50, 1], [33, 45, 1],
            [20, 65, 2], [23, 60, 2], [26, 58, 2],
            [15, 85, 3], [17, 82, 3], [19, 88, 3],
            [28, 72, 4], [31, 78, 4], [29, 74, 4],
        ]

        labels: List[str] = [
            "Rice", "Rice", "Rice",
            "Cotton", "Cotton", "Cotton",
            "Wheat", "Wheat", "Wheat",
            "Barley", "Barley", "Barley",
            "Sugarcane", "Sugarcane", "Sugarcane",
        ]

        return np.array(data), np.array(labels)

    def train(self) -> None:
        x_train, y_train_raw = self._build_training_data()
        y_train = self.encoder.fit_transform(y_train_raw)
        self.model.fit(x_train, y_train)
        self._trained = True

    @staticmethod
    def _soil_to_code(soil_type: str) -> int:
        mapping = {
            "clay": 0,
            "sandy": 1,
            "loamy": 2,
            "silty": 3,
            "peaty": 4,
        }
        return mapping.get(soil_type.lower().strip(), 2)

    def predict(self, temperature: float, humidity: float, soil_type: str) -> CropPredictionResult:
        if not self._trained:
            self.train()

        soil_code = self._soil_to_code(soil_type)
        features = np.array([[temperature, humidity, soil_code]])

        probabilities = self.model.predict_proba(features)[0]
        class_index = int(np.argmax(probabilities))
        confidence = int(round(float(probabilities[class_index]) * 100))

        crop = str(self.encoder.inverse_transform([class_index])[0])
        return CropPredictionResult(crop=crop, confidence=confidence)
