const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please enter your name'],
        trim: true,
    },
    email: {
        type: String,
        required: [true, 'Please enter your email'],
        trim: true,
        unique: [true, "email already exists"],
    },
    password: {
        type: String,
        required: [true, 'Please enter your password'],
    },
    favouriteGenres: {
        type: [{
            type: String,
            enum: ["Action", "Comedy", "Drama", "Thriller", "Sci-Fi", "Romance"],
        }],
        required: true,
    },
    plan: {
        type: {
            name: {
                type: String,
                required: true,
                enum: ["Basic", "Standard", "Premium"],
                default: 'Basic',
            },
            price: {
                type: Number,
                required: true,
                default: 99,
            },
            quality: {
                type: String,
                required: true,
                enum: ["720p, 1 device", "1080p, 2 devices", "4k, 4 devices"],
                default: "720p, 1 device"
            },
        },
        required: true,
    },
    isAdmin: {
        type: Boolean,
        default: false,
    },
    status: {
        type: String,
        default: "Active",
    }
}, { timestamps: true });

const UserModel = mongoose.model("User", UserSchema);

module.exports = UserModel;
