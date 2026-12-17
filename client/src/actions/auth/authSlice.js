/**
 * @file authSlice.js
 * @description Redux Toolkit slice managing user authentication state, 
 * async API thunks (login, register, logout), and local storage persistence.
 */

// npm installs
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// project imports
import authService from './authService';


// Get user from local storage.
const user = JSON.parse(localStorage.getItem('user'));

const initialState = {
    user:      user ? user : null,
    isError:   false,
    isSuccess: false,
    message:   ''
};

/**
 * Registers a new user by sending their credentials to the backend API.
 * Dispatches pending, fulfilled, or rejected actions under the 'auth/register' type.
 *
 * @param {Object} user - The new user's registration data (e.g., name, email, password).
 * @param {Object} thunkAPI - Redux Toolkit object containing dispatch, getState, and rejectWithValue.
 * @returns {Promise<Object>} The registered user data and token on success, or a rejected action with an error message.
 */
export const register = createAsyncThunk('auth/register', async(user, thunkAPI) => {
    try {
        return await authService.register(user);
    } catch (error) {
        const message = (error.response && error.response.data && error.response.data.message) || error.message || error.toString();
        return thunkAPI.rejectWithValue(message);
    }
});

/**
 * Async thunk to authenticate a user and store their session data.
 * Dispatches pending, fulfilled, and rejected action types under 'auth/login'.
 *
 * @param {Object} user - The user's login credentials (e.g., { email, password }).
 * @param {Object} thunkAPI - Redux Toolkit object containing dispatch, getState, and rejectWithValue.
 * @returns {Promise<Object>} The authenticated user data/token on success, or a rejected action with an error message.
 */
export const login = createAsyncThunk('auth/login', async(user, thunkAPI) => {
    try {
        return await authService.login(user);
    } catch (error) {
        const message = (error.response && error.response.data && error.response.data.message) || error.message || error.toString();
        return thunkAPI.rejectWithValue(message);
    }
});

/**
 * Async thunk to handle user logout.
 * Clears user session data via the authentication service and updates Redux state.
 * 
 * @param {Object} user - The current user data or token needed for logout.
 * @param {Object} thunkAPI - Redux Toolkit object containing dispatch, getState, and rejectWithValue.
 * @returns {Promise<any>} Resolves when logout succeeds, or rejects with an error message.
 */
export const logout = createAsyncThunk('auth/logout', async(user, thunkAPI) => {
    return await authService.logout(user);
});

/**
 * Redux slice managing user authentication state, including registration,
 * login, logout, and request lifecycle statuses.
 */
export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    /**
     * Resets status flags and error messages back to their default state.
     * Typically dispatched after displaying notifications or navigating away.
     */
    reset: (state) => {
      state.isLoading = false;
      state.isSuccess = false;
      state.isError = false;
      state.message = '';
    },
  },
  extraReducers: (builder) => {
    builder
      // --- Register Lifecycle ---
      .addCase(register.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(register.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.user = action.payload; // Store authenticated user data/token
      })
      .addCase(register.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload; // Capture error message from rejectWithValue
        state.user = null;
      })

      // --- Login Lifecycle ---
      .addCase(login.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.user = action.payload; // Store authenticated user data/token
      })
      .addCase(login.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload; // Capture error message from rejectWithValue
        state.user = null;
      })

      // --- Logout Lifecycle ---
      .addCase(logout.fulfilled, (state) => {
        state.user = null; // Clear user session from state
      });
  },
});

// export functions to be visible to other files.
export const { reset } = authSlice.actions;
export default authSlice.reducer;