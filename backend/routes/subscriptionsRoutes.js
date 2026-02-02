const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');
const { getSubscriptionsData } = require("../controllers/subscriptions");

router.route("/subscriptions").get(authMiddleware, adminMiddleware, getSubscriptionsData);

module.exports = router;