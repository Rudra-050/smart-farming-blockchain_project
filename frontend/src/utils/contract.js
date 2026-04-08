import { ethers } from 'ethers';

export const CONTRACT_ADDRESS = '0x1Dd1F64E36ae51ffd232cE910Fb1592eDdbA39da';
export const SEPOLIA_CHAIN_ID = '0xaa36a7';

export const CONTRACT_ABI = [
  {
    "anonymous": false,
    "inputs": [
      { "indexed": true, "internalType": "address", "name": "farmer", "type": "address" },
      { "indexed": false, "internalType": "int256", "name": "temperature", "type": "int256" },
      { "indexed": false, "internalType": "int256", "name": "humidity", "type": "int256" },
      { "indexed": false, "internalType": "string", "name": "soilType", "type": "string" },
      { "indexed": false, "internalType": "string", "name": "recommendedCrop", "type": "string" },
      { "indexed": false, "internalType": "uint256", "name": "confidence", "type": "uint256" },
      { "indexed": false, "internalType": "uint256", "name": "timestamp", "type": "uint256" }
    ],
    "name": "PredictionStored",
    "type": "event"
  },
  {
    "inputs": [],
    "name": "getAllPredictions",
    "outputs": [
      {
        "components": [
          { "internalType": "address", "name": "farmer", "type": "address" },
          { "internalType": "int256", "name": "temperature", "type": "int256" },
          { "internalType": "int256", "name": "humidity", "type": "int256" },
          { "internalType": "string", "name": "soilType", "type": "string" },
          { "internalType": "string", "name": "recommendedCrop", "type": "string" },
          { "internalType": "uint256", "name": "confidence", "type": "uint256" },
          { "internalType": "uint256", "name": "timestamp", "type": "uint256" }
        ],
        "internalType": "struct CropPredictionStorage.Prediction[]",
        "name": "",
        "type": "tuple[]"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "getMyPredictions",
    "outputs": [
      {
        "components": [
          { "internalType": "address", "name": "farmer", "type": "address" },
          { "internalType": "int256", "name": "temperature", "type": "int256" },
          { "internalType": "int256", "name": "humidity", "type": "int256" },
          { "internalType": "string", "name": "soilType", "type": "string" },
          { "internalType": "string", "name": "recommendedCrop", "type": "string" },
          { "internalType": "uint256", "name": "confidence", "type": "uint256" },
          { "internalType": "uint256", "name": "timestamp", "type": "uint256" }
        ],
        "internalType": "struct CropPredictionStorage.Prediction[]",
        "name": "",
        "type": "tuple[]"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "getPredictionCount",
    "outputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      { "internalType": "int256", "name": "temperature", "type": "int256" },
      { "internalType": "int256", "name": "humidity", "type": "int256" },
      { "internalType": "string", "name": "soilType", "type": "string" },
      { "internalType": "string", "name": "recommendedCrop", "type": "string" },
      { "internalType": "uint256", "name": "confidence", "type": "uint256" }
    ],
    "name": "storePrediction",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  }
];

export async function connectWallet() {
  if (!window.ethereum) {
    throw new Error('MetaMask is not installed');
  }

  const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
  return accounts[0] || '';
}

export async function ensureSepolia() {
  if (!window.ethereum) {
    throw new Error('MetaMask is not installed');
  }

  const chainId = await window.ethereum.request({ method: 'eth_chainId' });
  if (chainId === SEPOLIA_CHAIN_ID) {
    return;
  }

  await window.ethereum.request({
    method: 'wallet_switchEthereumChain',
    params: [{ chainId: SEPOLIA_CHAIN_ID }],
  });
}

export async function getContract() {
  if (!window.ethereum) {
    throw new Error('MetaMask is not installed');
  }

  if (!CONTRACT_ADDRESS || CONTRACT_ADDRESS.includes('YOUR_DEPLOYED')) {
    throw new Error('Set CONTRACT_ADDRESS in src/utils/contract.js');
  }

  const provider = new ethers.BrowserProvider(window.ethereum);
  const signer = await provider.getSigner();
  return new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
}

export function parsePrediction(item) {
  return {
    farmer: item.farmer,
    temperature: Number(item.temperature),
    humidity: Number(item.humidity),
    soilType: item.soilType,
    recommendedCrop: item.recommendedCrop,
    confidence: Number(item.confidence),
    timestamp: Number(item.timestamp),
  };
}
