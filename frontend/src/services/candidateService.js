import axios from 'axios';

const API_URL = 'http://localhost:5000/api/candidates';

const candidateService = {
  // Get all candidates with optional filters
  getAllCandidates: async (filters = {}) => {
    try {
      const params = new URLSearchParams();
      
      if (filters.search) params.append('search', filters.search);
      if (filters.status) params.append('status', filters.status);
      if (filters.sort) params.append('sort', filters.sort);

      const response = await axios.get(`${API_URL}?${params.toString()}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Get single candidate
  getCandidateById: async (id) => {
    try {
      const response = await axios.get(`${API_URL}/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Update candidate status
  updateStatus: async (id, status) => {
    try {
      const response = await axios.patch(`${API_URL}/${id}/status`, { status });
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Add note
  addNote: async (id, note) => {
    try {
      const response = await axios.post(`${API_URL}/${id}/notes`, { note });
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Delete note
  deleteNote: async (candidateId, noteId) => {
    try {
      const response = await axios.delete(`${API_URL}/${candidateId}/notes/${noteId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }
};

export default candidateService;