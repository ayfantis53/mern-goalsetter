/**
 * @fileoverview Routes for managing Goals resources.
 * Base path: /api/goals
 */

// npm installs
import express from 'express';

// project imports
import protect from '../middleware/authMiddleware.js';
import { getGoals, setGoal, updateGoal, deleteGoal } from '../controllers/goals.controller.js';


// create a new router object which is an isolated instance of middleware and routing functions.
const router = express.Router();

/**
 * @route   GET /api/goals
 * @desc    Fetch all goals.
 * @access  Public
 */
router.route('/').get(protect, getGoals).post(protect, setGoal);

/**
 * @route   DELETE /api/goals/:id
 * @desc    Delete a goal permanently.
 * @access  Public
 */
router.route('/:id').put(protect, updateGoal).delete(protect, deleteGoal);


// Default export because we are exporting a single primary variable from this module.
export default router;