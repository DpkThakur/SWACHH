// API Service for Authentication
import axios from 'axios';

// Set base URL for the API
const API_URL = 'http://localhost:5000/api/auth'; // Ensure this matches your backend port

// Register a new user
export const registerUser = async (userData) => {
  try {
    const response = await axios.post(`${API_URL}/register`, userData);
    return response.data;
  } catch (error) {
    // Return error message from the backend
    throw error.response?.data?.msg || 'Registration failed due to a network error.';
  }
};

// Log in a user (using email or username as identifier)
export const loginUser = async (identifier, password) => {
  try {
    const response = await axios.post(`${API_URL}/login`, { identifier, password });
    return response.data;
  } catch (error) {
    // Return error message from the backend
    throw error.response?.data?.msg || 'Login failed due to a network error.';
  }
};
