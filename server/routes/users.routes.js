/**
 * @fileoverview Routes for managing Users resources.
 * Base path: /api/users
 */

// npm installs
import express from 'express';

// project imports
import protect from '../middleware/authMiddleware.js';
import { registerUser, loginUser, getMe } from '../controllers/users.controller.js';


// create a new router object which is an isolated instance of middleware and routing functions.
const router = express.Router();

/**
 * @route   POST /api/users
 * @desc    Create a new User
 * @body    { title: String (required), description: String }
 */
router.route('/').post(registerUser);

/**
 * @route   POST /api/users/login
 * @desc    Create a new User
 * @access  Private (Requires JWT)
 */
router.route('/login').post(loginUser);

/**
 * @route   GET /api/users/me
 * @desc    Fetch a user.
 * @access  Public
 */
router.route('/me').get(protect, getMe);


// Default exports used because we are exporting a single primary variable from this module.
export default router;