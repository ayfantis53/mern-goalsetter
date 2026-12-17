/**
 * @fileoverview Frontend authentication service for managing user sessions,
 * API auth requests, and local token persistence.
 */


// npm installs
import axios from 'axios';


// STRICTLY FOR MAKING HTTP REQUEST AND SENDING THE DATA TO LOCAL STORAGE
const API_URL = '/api/users';


/**
 * Registers a new user by sending their details to the backend API
 * and caches the returned user data (including JWT token) in local storage.
 *
 * @async
 * @function register
 * @route /api/users
 * @param {Object} userData - The registration payload (e.g., { name, email, password }).
 * @returns {Promise<Object>} The registered user data and authentication token from the server.
 * @throws {Error} Will throw an Axios error if the network request fails or validation fails (e.g., 400 Bad Request).
 */
const register = async(userData) => {
    const response = await axios.post(`${API_URL}/`, userData);

    if (response.data) {
        localStorage.setItem('user', JSON.stringify(response.data));
    }

    return response.data;
}

/**
 * Authenticates a user against the backend API and persists their session locally.
 *
 * @async
 * @function login
 * @route /api/login  
 * @param {Object} userData - The user's login credentials (e.g., { email, password })..
 * @returns {Promise<Object>} The authenticated user payload (typically user details and a JWT).
 * @throws {AxiosError} Throws an error if the HTTP request fails (e.g., 401 Unauthorized or network issue).
 */
const login = async(userData) => {
    const response = await axios.post(`${API_URL}/login`, userData);

    if (response.data) {
        localStorage.setItem('user', JSON.stringify(response.data));
    }

    return response.data;
}

/**
 * Logs out the current user by clearing their session data from local storage.
 *
 * @async
 * @function logout
 * @route /api/logout 
 * @returns {Promise<void>} Resolves once the user item is removed from localStorage.
 */
const logout = async() => {
    localStorage.removeItem('user');
}


// export functions to be visible to other files
const authService = { register, logout, login };
export default authService;