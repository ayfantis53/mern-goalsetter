// npm installs
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// project imports
import goalService from './goalService';


/**
 * Initial state for the goals slice.
 * Tracks the list of goals along with request status flags and error messages.
 */
const initialState = {
    goals:     [],
    isError:   false,
    isSuccess: false,
    isLoading: false,
    message:   ''
};

// ==========================================
// Async Thunks (API Interactions)
// ==========================================

/**
 * Creates a new goal for the authenticated user.
 * @param {Object} goalData - The payload containing the goal details (e.g., { text: 'Learn Redux' }).
 * @param {Object} thunkAPI - Redux Toolkit thunk API used to access global state and handle rejections.
 */
export const createGoal = createAsyncThunk('goals/create', async (goalData, thunkAPI) => {
    try {
        // Retrieve the JWT token from the auth slice in the global Redux store
        const token = thunkAPI.getState().auth.user.token;
        return await goalService.createGoal(goalData, token);
    } catch (error) {
        // Extract the most descriptive error message available from the backend or Axios
        const message =
            (error.response && error.response.data && error.response.data.message) ||
            error.message ||
            error.toString();
        return thunkAPI.rejectWithValue(message);
    }
});

/**
 * Fetches all goals belonging to the authenticated user.
 * @param {void} _ - Placeholder parameter since no payload is required.
 * @param {Object} thunkAPI - Redux Toolkit thunk API.
 */
export const getGoals = createAsyncThunk('goals/getAll', async (_, thunkAPI) => {
    try {
        const token = thunkAPI.getState().auth.user.token;
        return await goalService.getGoals(token);
    } catch (error) {
        const message =
            (error.response && error.response.data && error.response.data.message) ||
            error.message ||
            error.toString();
        return thunkAPI.rejectWithValue(message);
    }
});

/**
 * Deletes a specific goal by its MongoDB ID.
 * @param {string} id - The unique `_id` of the goal to delete.
 * @param {Object} thunkAPI - Redux Toolkit thunk API.
 */
export const deleteGoal = createAsyncThunk('goals/delete', async (id, thunkAPI) => {
    try {
        const token = thunkAPI.getState().auth.user.token;
        return await goalService.deleteGoal(id, token);
    } catch (error) {
        const message =
            (error.response && error.response.data && error.response.data.message) ||
            error.message ||
            error.toString();
        return thunkAPI.rejectWithValue(message);
    }
});

// Redux slice managing goal state and async request lifecycles.
export const goalSlice = createSlice({
    name: 'goal',
    initialState,
    // Synchronous reducers for direct state updates.
    reducers: {
        /**
         * Resets the goal state back to its initial default values.
         * Typically dispatched on component unmount or user logout.
         */
        reset: (state) => initialState,
    },
    // Asynchronous reducers handling the lifecycle (pending, fulfilled, rejected) of the thunks above.
    extraReducers: (builder) => {
        builder
            // --- Create Goal Cases ---
            .addCase(createGoal.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(createGoal.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                // Redux Toolkit uses Immer under the hood, allowing direct array mutation.
                state.goals.push(action.payload);
            })
            .addCase(createGoal.rejected, (state, action) => {
                state.isLoading = false;
                state.isError   = true;
                state.message   = action.payload; // Error message passed from rejectWithValue.
            })

            // --- Get All Goals Cases ---
            .addCase(getGoals.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(getGoals.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.goals     = action.payload;
            })
            .addCase(getGoals.rejected, (state, action) => {
                state.isLoading = false;
                state.isError   = true;
                state.message   = action.payload;
            })

            // --- Delete Goal Cases ---
            .addCase(deleteGoal.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(deleteGoal.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                // Filter out the deleted goal from the state array using the ID returned by the API.
                state.goals     = state.goals.filter((goal) => goal._id !== action.payload.id);
            })
            .addCase(deleteGoal.rejected, (state, action) => {
                state.isLoading = false;
                state.isError   = true;
                state.message   = action.payload;
            });
    },
});


// Export synchronous actions and the slice reducer.
export const { reset } = goalSlice.actions;
export default goalSlice.reducer;