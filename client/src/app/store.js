/**
 * @fileoverview Redux store configuration for the MERN application.
 * Combines feature reducers for user authentication and goal management.
 */

// npm installs
import { configureStore } from '@reduxjs/toolkit';

// project imports
import authReducer from '../actions/auth/authSlice';
import goalReducer from '../actions/goals/goalSlice';


/**
 * Configures and exports the central Redux store.
 *
 * @type {import('@reduxjs/toolkit').EnhancedStore}
 * @property {Object} reducer - Root reducer mapping state slices to their respective handlers.
 * @property {Function} reducer.auth - Manages user authentication state, credentials, and tokens.
 * @property {Function} reducer.goals - Manages CRUD state and API request statuses for user goals.
 */
export const store = configureStore({
  reducer: {
    auth: authReducer,
    goals: goalReducer,
  },
});
