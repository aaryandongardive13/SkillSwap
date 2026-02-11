// API Service for SkillSwap
const API_URL = 'http://localhost:5000/api';

// Helper function for making API requests
async function apiRequest(endpoint, method = 'GET', data = null, token = null) {
    const headers = {
        'Content-Type': 'application/json'
    };

    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    const config = {
        method,
        headers
    };

    if (data) {
        config.body = JSON.stringify(data);
    }

    try {
        console.log(`Making ${method} request to ${API_URL}${endpoint}`, config);
        
        const response = await fetch(`${API_URL}${endpoint}`, config);
        console.log(`Response status: ${response.status}`);
        
        // Check if the response is valid JSON
        let responseData;
        try {
            const text = await response.text();
            console.log('Raw response:', text);
            responseData = text ? JSON.parse(text) : {};
        } catch (e) {
            console.error('Error parsing JSON response:', e);
            throw new Error('Invalid response from server. Please try again later.');
        }

        if (!response.ok) {
            throw new Error(responseData.error || responseData.message || 'Something went wrong');
        }

        return responseData;
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
}

// Auth API
const authAPI = {
    // Register a new user
    register: async (userData) => {
        return await apiRequest('/auth/register', 'POST', userData);
    },

    // Login user
    login: async (credentials) => {
        return await apiRequest('/auth/login', 'POST', credentials);
    },

    // Get current user
    getCurrentUser: async (token) => {
        return await apiRequest('/auth/me', 'GET', null, token);
    }
};

// User API
const userAPI = {
    // Get user by ID
    getUser: async (userId, token) => {
        return await apiRequest(`/users/${userId}`, 'GET', null, token);
    },

    // Update user
    updateUser: async (userId, userData, token) => {
        return await apiRequest(`/users/${userId}`, 'PUT', userData, token);
    },

    // Delete user
    deleteUser: async (userId, token) => {
        return await apiRequest(`/users/${userId}`, 'DELETE', null, token);
    }
};

// Tutor API
const tutorAPI = {
    // Get all tutors
    getTutors: async (query = '') => {
        return await apiRequest(`/tutors${query}`);
    },

    // Get tutor by ID
    getTutor: async (tutorId) => {
        return await apiRequest(`/tutors/${tutorId}`);
    },

    // Create tutor profile
    createTutor: async (tutorData, token) => {
        return await apiRequest('/tutors', 'POST', tutorData, token);
    },

    // Update tutor profile
    updateTutor: async (tutorId, tutorData, token) => {
        return await apiRequest(`/tutors/${tutorId}`, 'PUT', tutorData, token);
    },

    // Delete tutor profile
    deleteTutor: async (tutorId, token) => {
        return await apiRequest(`/tutors/${tutorId}`, 'DELETE', null, token);
    }
};

// Skill API
const skillAPI = {
    // Get all skills
    getSkills: async (query = '') => {
        return await apiRequest(`/skills${query}`);
    },

    // Get skill by ID
    getSkill: async (skillId) => {
        return await apiRequest(`/skills/${skillId}`);
    }
};

// Export all APIs
const API = {
    auth: authAPI,
    user: userAPI,
    tutor: tutorAPI,
    skill: skillAPI
};

// Make API available globally
window.API = API;