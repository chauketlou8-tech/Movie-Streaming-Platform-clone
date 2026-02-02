const asyncHandler = require('../middleware/asyncHandler');
const Subscriptions = require('../model/subscriptionModel');

const getSubscriptionsData = asyncHandler(async (req, res) => {
    const subscriptionsData = await Subscriptions.find({});

    res.status(200).json({subscriptionsData});
});


module.exports = {
    getSubscriptionsData,
}