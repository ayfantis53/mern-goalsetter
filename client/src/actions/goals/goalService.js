/**
 * @file goalService.js
 * @description Service layer for handling HTTP requests to the Goals API.
 */

// npm installs
import axios from 'axios';


// Base endpoint for all goal-related API requests.
const API_URL = '/api/goals';

/**
 * Helper function to generate the authorization header configuration.
 * @param {string} token - The user's JWT authentication token.
 * @returns {Object} Axios request configuration object containing headers.
 */
const getAuthConfig = (token) => ({
    headers: {
        Authorization: `Bearer ${token}`,
    },
});

/**
 * Create a new goal.
 * @route   POST /api/goals/
 * @access  Private
 * @param   {Object} goalData - The payload containing the new goal details (e.g., { text: 'Learn MERN' }).
 * @param   {string} token - The user's JWT authentication token.
 * @returns {Promise<Object>} The newly created goal object returned by the server.
 */
const createGoal = async (goalData, token) => {
    const response = await axios.post(`${API_URL}/`, goalData, getAuthConfig(token));
    return response.data;
};


/**
 * Retrieve all goals for the authenticated user.
 * @route   GET /api/goals/
 * @access  Private
 * @param   {string} token - The user's JWT authentication token.
 * @returns {Promise<Array<Object>>} An array of goal objects belonging to the user.
 */
const getGoals = async (token) => {
    const response = await axios.get(`${API_URL}/`, getAuthConfig(token));
    return response.data;
};

/**
 * Delete a specific goal by its ID.
 * @route   DELETE /api/goals/:id
 * @access  Private
 * @param   {string} goalId - The unique MongoDB ID of the goal to delete.
 * @param   {string} token - The user's JWT authentication token.
 * @returns {Promise<Object>} Confirmation payload (typically containing the deleted goal's ID).
 */
const deleteGoal = async (goalId, token) => {
    const response = await axios.delete(`${API_URL}/${goalId}`, getAuthConfig(token));
    return response.data;
};


// Bundle and export all goal service methods for use in Redux slices or components.
const goalService = {
    createGoal,
    getGoals,
    deleteGoal,
};

export default goalService;