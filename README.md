# AI-Powered Smart Farming with Blockchain Traceability

A complete prototype that predicts suitable crops using Python ML and stores prediction records on Ethereum for transparency and auditability.

## Project Structure
- contracts/CropPredictionStorage.sol
- ai-backend/
- frontend/

## Features
- Input temperature, humidity, and soil type
- AI model predicts crop + confidence
- Store prediction on blockchain
- Retrieve on-chain history by wallet
- 4 pages: Home, Input, Prediction, History

## 1) Deploy Smart Contract (Remix + MetaMask)
1. Open Remix IDE.
2. Paste code from `contracts/CropPredictionStorage.sol`.
3. Compile with Solidity 0.8.20.
4. Deploy using Injected Provider on Sepolia.
5. Copy deployed contract address.

## 2) Configure Frontend Contract Address
1. Open `frontend/src/utils/contract.js`.
2. Replace `CONTRACT_ADDRESS` with deployed address.

## 3) Run AI Backend
```powershell
cd ai-backend
python -m venv .venv
.\.venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

Backend runs at `http://localhost:5000`.

## 4) Run Frontend
```powershell
cd frontend
npm install
npm start
```

Frontend runs at `http://localhost:3000`.

## Usage Flow
1. Connect wallet on frontend.
2. Open Input page, enter farm conditions, and predict.
3. Open Prediction page and store result on-chain.
4. Open History page to view blockchain prediction records.

## Notes
- This is a prototype for educational use.
- Model is trained on a synthetic dataset and can be improved with real agricultural data.
