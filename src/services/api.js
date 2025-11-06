import axios from 'axios';

const API_BASE = 'http://localhost:5000/api';

// Add token to requests
const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const submitProject = async (data) => {
  const response = await axios.post(`${API_BASE}/restoration/submit`, data, {
    headers: getAuthHeaders()
  });
  return response.data;
};

export const createProject = async (data) => {
  const response = await axios.post(`${API_BASE}/restoration/submit`, data, {
    headers: getAuthHeaders()
  });
  return response.data;
};

export const getDeveloperProjects = async (developerId) => {
  const response = await axios.get(`${API_BASE}/restoration/developer/${developerId}`, {
    headers: getAuthHeaders()
  });
  return response.data;
};

export const getPendingVerifications = async () => {
  const response = await axios.get(`${API_BASE}/verification/pending`, {
    headers: getAuthHeaders()
  });
  return response.data;
};

export const verifyProject = async (id, data) => {
  const response = await axios.post(`${API_BASE}/verification/verify/${id}`, data, {
    headers: getAuthHeaders()
  });
  return response.data;
};

export const getVerificationHistory = async () => {
  const response = await axios.get(`${API_BASE}/verification/history`, {
    headers: getAuthHeaders()
  });
  return response.data;
};

export const getCreditBalance = async (address) => {
  const response = await axios.get(`${API_BASE}/credits/balance/${address}`, {
    headers: getAuthHeaders()
  });
  return response.data;
};

// Marketplace APIs
export const getMarketplaceListings = async () => {
  const response = await axios.get(`${API_BASE}/marketplace/listings`, {
    headers: getAuthHeaders()
  });
  return response.data;
};

export const listCreditsForSale = async (data) => {
  const response = await axios.post(`${API_BASE}/marketplace/list`, data, {
    headers: getAuthHeaders()
  });
  return response.data;
};

export const purchaseCredits = async (data) => {
  const response = await axios.post(`${API_BASE}/marketplace/purchase`, data, {
    headers: getAuthHeaders()
  });
  return response.data;
};

export const getUserWallet = async (userId, role) => {
  const response = await axios.get(`${API_BASE}/marketplace/wallet/${userId}?role=${role}`, {
    headers: getAuthHeaders()
  });
  return response.data;
};

export const getAvailableCredits = async (projectId, userId) => {
  const response = await axios.get(`${API_BASE}/marketplace/available-credits/${projectId}/${userId}`, {
    headers: getAuthHeaders()
  });
  return response.data;
};

// Portfolio APIs
export const getUserPortfolio = async (userId) => {
  const response = await axios.get(`${API_BASE}/portfolio/credits/${userId}`, {
    headers: getAuthHeaders()
  });
  return response.data;
};

export const getTransactionHistory = async (userId) => {
  const response = await axios.get(`${API_BASE}/portfolio/transactions/${userId}`, {
    headers: getAuthHeaders()
  });
  return response.data;
};

export const getPortfolioAnalytics = async (userId) => {
  const response = await axios.get(`${API_BASE}/portfolio/analytics/${userId}`, {
    headers: getAuthHeaders()
  });
  return response.data;
};

export const transferCredits = async (data) => {
  const response = await axios.post(`${API_BASE}/portfolio/transfer`, data, {
    headers: getAuthHeaders()
  });
  return response.data;
};

export const retireCredits = async (data) => {
  const response = await axios.post(`${API_BASE}/portfolio/retire`, data, {
    headers: getAuthHeaders()
  });
  return response.data;
};

// Connect wallet
export const connectWallet = async (walletAddress, userId) => {
  const response = await axios.post(`${API_BASE}/auth/connect-wallet`, {
    walletAddress,
    userId
  }, {
    headers: getAuthHeaders()
  });
  return response.data;
};