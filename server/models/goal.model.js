// npm installs
import mongoose from "mongoose";


/**
 * Represents a single goal entry created by a user.
 * @typedef {Object} goalSchema
 * @property {string} user - The unique ID or username of the user who created the goal.
 * @property {string} text - The descriptive text or content of the goal entry.
 */
// assign the Mongoose Schema constructor function and create a new schema object.
const goalSchema = mongoose.Schema({
    user: {
        type:     mongoose.Schema.Types.ObjectId,
        required: true,
        ref:      'User'
    },
    text: {
        type:     String,
        required: [true, 'Please add a text value'],
    }
}, {
    timestamps:   true,       // Automatically add 'createdAt' and 'updatedAt' fields.
});

// create a model using schema definition.
const Goal = mongoose.model('Goal', goalSchema);


// Default exports used because we are exporting a single primary Object from this module.
export default Goal;