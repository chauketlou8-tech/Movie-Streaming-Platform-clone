require('dotenv').config();
const User = require("../model/userModel");
const Subscriptions = require("../model/subscriptionModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const asyncHandler = require("../middleware/asyncHandler");

const createUser = asyncHandler(async (req, res) => {
    const { name, email, plan, favouriteGenres, password } = req.body;
    const adminEmails = ["chauketlou8@gmail.com", "chktlo003@myuct.ac.za"]

    if (!name || !email || !password) {
        return res.status(400).json({
            success: false,
            message: "Name, email and password are required"
        });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
        return res.status(409).json({
            success: false,
            message: "Email already exists"
        });
    }

    const hashedPassword = await hashPassword(password);
    const isAdmin = adminEmails.includes(email);

    const user = await User.create({
        name,
        email,
        password: hashedPassword,
        plan,
        favouriteGenres,
        isAdmin,
    });

    await Subscriptions.create({
        name: plan.name,
        price: plan.price,
        quality: plan.quality,
        user: user._id
    });

    const token = jwt.sign({ id: user._id, name: user.name, isAdmin: user.isAdmin}, process.env.JWT_SECRET, {expiresIn: "1h"});

    res.status(201).json({
        success: true,
        message: "User created successfully",
        token,
        user
    });
});


const login = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            success: false,
            message: "Email and password are required"
        });
    }

    const user = await User.findOne({ email });

    if (!user) {
        return res.status(401).json({
            success: false,
            message: "User does not exist"
        });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        return res.status(401).json({
            success: false,
            message: "Incorrect password"
        });
    }

    //create the json web token
    const token = jwt.sign({ id: user._id, name: user.name, isAdmin: user.isAdmin}, process.env.JWT_SECRET, {expiresIn: "1h"});

    res.status(200).json({
        success: true,
        message: "Login successful",
        user: {
            id: user._id,
            name: user.name,
            email: user.email
        },
        token
    });
});

const getUser = asyncHandler(async (req, res) => {
    const currentUser = await User.findById(req.user.id);

    res.status(200).json({
        user: currentUser,
    })
})


const hashPassword = async (password) => {
    const salt = await bcrypt.genSalt(15);
    return await bcrypt.hash(password, salt);
}


module.exports = { createUser, login, getUser };