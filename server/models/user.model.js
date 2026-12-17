// npm installs
import mongoose from 'mongoose';

/**
 * * Represents a User in the application.
 * @typedef {Object} userSchema
 * @property {string} name     - Display name shown in the UI.
 * @property {string} email    - Primary contact and login email.
 * @property {string} password - Hashed password string (never store plain text).
 */
const userSchema = mongoose.Schema(
    {
        name: {
            type:     String,
            required: [true, 'Please add a name'],
        },
        email: {
            type:     String,
            required: [true, 'Please add a email'],
            unique:   true,
        },
        password: {
            type:     String,
            required: [true, 'Please add a password'],
        },
    }, {
        timestamps:   true,       // Automatically add 'createdAt' and 'updatedAt' fields.
    }
);

// create a model using schema definition.
const User = mongoose.model('User', userSchema);


// Default exports used because we are exporting a single primary Object from this module.
export default User;