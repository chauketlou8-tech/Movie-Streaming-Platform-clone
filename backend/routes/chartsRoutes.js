const express = require("express");
const router = express.Router();
const { updateRevenue, getRevenue, updateGrowthData, getGrowthData, updateSubscriptionData, getSubscriptions } = require("../controllers/charts");

router.get("/revenue", getRevenue);
router.get("/growth", getGrowthData);
router.get("/subscriptions", getSubscriptions);
router.post("/update/revenue", updateRevenue);
router.post("/update/growth", updateGrowthData);
router.post("/update/subscriptions", updateSubscriptionData);

module.exports = router;
