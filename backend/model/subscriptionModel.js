const mongoose = require("mongoose");

const subscriptionSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        enum: ["Basic", "Standard", "Premium"]
    },

    price: {
        type: Number,
        required: true,
        enum: [99, 149, 199]
    },

    quality: {
        type: String,
        required: true,
        enum: ["720p, 1 device", "1080p, 2 devices", "4k, 4 devices"]
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        unique: true
    }
}, {timestamps: true});

const Subscriptions = mongoose.model("Subscriptions", subscriptionSchema);

module.exports = Subscriptions;