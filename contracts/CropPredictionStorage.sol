// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract CropPredictionStorage {
    struct Prediction {
        address farmer;
        int256 temperature;
        int256 humidity;
        string soilType;
        string recommendedCrop;
        uint256 confidence;
        uint256 timestamp;
    }

    Prediction[] private predictions;
    mapping(address => uint256[]) private userPredictionIndexes;

    event PredictionStored(
        address indexed farmer,
        int256 temperature,
        int256 humidity,
        string soilType,
        string recommendedCrop,
        uint256 confidence,
        uint256 timestamp
    );

    function storePrediction(
        int256 temperature,
        int256 humidity,
        string calldata soilType,
        string calldata recommendedCrop,
        uint256 confidence
    ) external {
        require(bytes(soilType).length > 0, "Soil type is required");
        require(bytes(recommendedCrop).length > 0, "Recommended crop is required");
        require(confidence <= 100, "Confidence must be between 0 and 100");

        Prediction memory newPrediction = Prediction({
            farmer: msg.sender,
            temperature: temperature,
            humidity: humidity,
            soilType: soilType,
            recommendedCrop: recommendedCrop,
            confidence: confidence,
            timestamp: block.timestamp
        });

        predictions.push(newPrediction);
        userPredictionIndexes[msg.sender].push(predictions.length - 1);

        emit PredictionStored(
            msg.sender,
            temperature,
            humidity,
            soilType,
            recommendedCrop,
            confidence,
            block.timestamp
        );
    }

    function getPredictionCount() external view returns (uint256) {
        return predictions.length;
    }

    function getAllPredictions() external view returns (Prediction[] memory) {
        return predictions;
    }

    function getMyPredictions() external view returns (Prediction[] memory) {
        uint256[] memory indexes = userPredictionIndexes[msg.sender];
        Prediction[] memory myPredictions = new Prediction[](indexes.length);

        for (uint256 i = 0; i < indexes.length; i++) {
            myPredictions[i] = predictions[indexes[i]];
        }

        return myPredictions;
    }
}
