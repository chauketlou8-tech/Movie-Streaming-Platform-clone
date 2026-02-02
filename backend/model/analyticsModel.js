const mongoose = require('mongoose');

const activitySchema = new mongoose.Schema({
    activity: {
        type: String,
        required: true,
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }
}, {timestamps: true});

const Activity = mongoose.model('Activity', activitySchema);

module.exports = {
    Activity
}