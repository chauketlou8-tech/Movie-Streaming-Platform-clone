const express = require('express');
const router = express.Router();
const { createActivity, getActivities } = require("../controllers/activity");
const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

router.route("/").get(authMiddleware, adminMiddleware, getActivities).post(createActivity);