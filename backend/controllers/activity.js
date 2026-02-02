const asyncHandler = require("../middleware/asyncHandler");
const { Activity } = require("../model/analyticsModel");

//create a new activity
const createActivity = asyncHandler(async (req, res) => {
    const { activity, user } = req.body;

    if (!activity) {
        return res.status(400).json({
            success: false,
            message: "No activity found"
        });
    }

    const newActivity = await Activity.create({ activity, user });

    res.status(201).json({
        success: true,
        activity: newActivity,
    });
});

//get activities
const getActivities = asyncHandler(async (req, res) => {
    const activities = await Activity.find({});

    res.status(200).json({
        success: true,
        activities
    })
});

module.exports = {
    createActivity,
    getActivities
}