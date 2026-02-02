const asyncHandler = require("../middleware/asyncHandler");
const User = require("../model/userModel");
const Movies = require("../model/movieModel");
const Subscriptions = require("../model/subscriptionModel");
const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");

const getUsers = asyncHandler(async (req, res) => {
    const users = await User.find({});
    return res.status(200).json(users);
});

const getSingleUser = asyncHandler(async (req, res) => {
    const user = await User.findById(req.params.id);

    if (!user) {
        return res.status(404).json({msg: "User not found"});
    }

    return res.status(200).json(user);
});

const deleteUser = asyncHandler(async (req, res) => {
    const { id } = req.params;

    // delete user
    const userResult = await User.findByIdAndDelete(id);

    if (!userResult) {
        return res.status(404).json({ message: "User not found" });
    }

    // delete ALL subscriptions for that user
    await Subscriptions.deleteOne({ user: id });

    res.status(200).json({ message: "User and subscriptions deleted" });
});


const updateUser = asyncHandler(async (req, res) => {
    const { name, email, favouriteGenres, plan, isAdmin, status } = req.body;

    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ msg: "User not found" });

    const updates = {};
    if (name) updates.name = name;
    if (email) updates.email = email;
    if (favouriteGenres) updates.favouriteGenres = favouriteGenres;
    if (plan) updates.plan = plan;
    if (typeof isAdmin !== "undefined") updates.isAdmin = isAdmin;
    if (status) updates.status = status;

    const updatedUser = await User.findByIdAndUpdate(req.params.id, updates, { new: true });
    return res.status(200).json(updatedUser);
});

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

    res.status(201).json({
        success: true,
        message: "User created successfully",
        user
    });
});

const getStorageData = asyncHandler(async (req, res) => {
    const db = mongoose.connection.db;

    if (!db) {
        return res.status(500).json({ msg: "Database not connected" });
    }

    const dbStats = await db.command({ dbStats: 1 });
    const qps = await estimateQPS(db);
    const usersStats = await db.command({ collStats: "users" });
    const contentStats = await db.command({ collStats: "movies" });
    const subscriptionsStats = await db.command({ collStats: "subscriptions" });

    const lastUpdatedUser = await User.findOne().sort({ updatedAt: -1 }).select("updatedAt");
    const lastUpdatedMovie = await Movies.findOne().sort({ updatedAt: -1 }).select("updatedAt");
    const lastUpdatedSubscription = await Subscriptions.findOne().sort({ updatedAt: -1 }).select("updatedAt");

    res.status(200).json({
        database: {
            name: dbStats.db,
            totalSizeGB: (dbStats.dataSize / 1024 / 1024 /1024).toFixed(2),
            queriesPerSecond: qps,
            avgQueryTimeMs: null,
            collections: dbStats.collections
        },
        users: {
            name: "users",
            documents: usersStats.count,
            sizeMB: (usersStats.size / 1024 / 1024).toFixed(2),
            storageSizeMB: (usersStats.storageSize / 1024 / 1024).toFixed(2),
            avgDocSizeKB: (usersStats.avgObjSize / 1024).toFixed(2),
            indexes: usersStats.nindexes,
            lastUpdated: lastUpdatedUser
        },
        content: {
            name: "content",
            documents: contentStats.count,
            sizeMB: (contentStats.size / 1024 / 1024).toFixed(2),
            storageSizeMB: (contentStats.storageSize / 1024 / 1024).toFixed(2),
            avgDocSizeKB: (contentStats.avgObhSize / 1024).toFixed(2),
            indexes: contentStats.nindexes,
            lastUpdated: lastUpdatedMovie
        },
        subscriptions: {
            name: "subscriptions",
            documents: subscriptionsStats.count,
            sizeMB: (subscriptionsStats.size / 1024 / 1024).toFixed(2),
            storageSizeMB: (subscriptionsStats.storageSize / 1024 / 1024).toFixed(2),
            avgDocSizeKB: (subscriptionsStats.avgObhSize / 1024).toFixed(2),
            indexes: subscriptionsStats.nindexes,
            lastUpdated: lastUpdatedSubscription
        }
    });
});

const estimateQPS = async (db, intervalMs = 5000) => {
    const getTotalOps = async () => {
        const status = await db.admin().serverStatus();
        const ops = status.opcounters;

        return ( ops.query + ops.insert + ops.update + ops.delete + ops.getmore + ops.command);
    };

    const startOps = await getTotalOps();

    await new Promise(resolve => setTimeout(resolve, intervalMs));

    const endOps = await getTotalOps();

    const qps = (endOps - startOps) / (intervalMs / 1000);

    return Math.round(qps);
};


const hashPassword = async (password) => {
    const salt = await bcrypt.genSalt(15);
    return await bcrypt.hash(password, salt);
}


module.exports = { getUsers, getSingleUser, deleteUser, updateUser, createUser, getStorageData };