import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export const api = {
  generateRecipe: async (data) => {
    const response = await axios.post(`${API_BASE_URL}/generate`, data);
    return response.data;
  },

  analyzeNutrition: async (ingredients) => {
    const response = await axios.post(`${API_BASE_URL}/nutrition`, { ingredients });
    return response.data;
  },

  mintIngredients: async (data) => {
    const response = await axios.post(`${API_BASE_URL}/mint/ingredients`, data);
    return response.data;
  },

  mintRecipe: async (data) => {
    const response = await axios.post(`${API_BASE_URL}/mint/recipe`, data);
    return response.data;
  },

  getPantry: async (wallet) => {
    const response = await axios.get(`${API_BASE_URL}/pantry/${wallet}`);
    return response.data;
  }
};
