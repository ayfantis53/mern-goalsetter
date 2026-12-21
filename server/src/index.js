// npm installs
import cors     from 'cors';
import dotenv   from 'dotenv';
import express  from 'express';

// project imports
import { connectDB } from '../lib/db.js';
import userRoutes    from '../routes/users.routes.js';
import goalRoutes    from '../routes/goals.routes.js';
import errorHandler  from '../middleware/errorMiddleware.js';


/** --------------------------------------------------------------------------
 * Main server entry point for the MERN application.
 * Configures middleware, connects to MongoDB, and initializes routes.
 * -------------------------------------------------------------------------- */
dotenv.config();    // returns an object of parsed .env file.

const app  = express();                                 // inititalize express.
const port = process.env.PORT || 5000;                  // set port.

// Middleware setup (Needs to be above app.use routes).
app.use(cors());                                        // Enable Cross-Origin Resource Sharing.
app.use(errorHandler);
app.use(express.json());                                // Parse incoming JSON payloads.
app.use(express.urlencoded({ extended: false }));

// Route setup to databases.
app.use('/api/goals', goalRoutes);
app.use('/api/users', userRoutes);

// Start the server & connect to database, PORT.
app.listen(port, () => {
    console.log(`Server started on Port: ${port}`);
    connectDB();
});