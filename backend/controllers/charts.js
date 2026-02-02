const asyncHandler = require("../middleware/asyncHandler");
const { readFile, writeFile } = require('fs/promises');
const path = require("path");

const revenueFilePath = path.join(__dirname, "../public/revenueGrowthData.json");
const growthFilePath = path.join(__dirname, "../public/userGrowthData.json");
const subscriptionsFilePath = path.join(__dirname, "../public/subscription.json");

const months = {
    0: "January",
    1: "February",
    2: "March",
    3: "April",
    4: "May",
    5: "June",
    6: "July",
    7: "August",
    8: "September",
    9: "October",
    10: "November",
    11: "December",
};

const updateRevenue = asyncHandler(async (req, res) => {
    const { revenue } = req.body;

    if (typeof revenue !== "number") {
        return res.status(400).json({ message: "Revenue must be a number" });
    }

    const data = await readFile(revenueFilePath, "utf-8");
    const growthData = JSON.parse(data);

    const currentMonth = new Date().getMonth();

    growthData.forEach((item) => {
        if (item.month === months[currentMonth]) {
            item.revenue = revenue;
        }
    });

    await writeFile(revenueFilePath, JSON.stringify(growthData, null, 2));

    res.status(200).json({ message: "Revenue updated successfully", growthData });
});

const updateGrowthData = asyncHandler(async (req, res) => {
    const { users } = req.body;

    const data = await readFile(growthFilePath, "utf-8");
    const growthData = JSON.parse(data);

    const numWeeks = numWeeksInMonth();

    //if it's a new month with different number of weeks
    if (growthData.length !== numWeeks) {
        const newData = [];

        [...Array(numWeeks).keys()].map((_, index) => {
            //only update for the first week
            let newObj = {
                "week": `week${index + 1}`,
                "total": index === 0 ? users.length : "N/A",
                "active": index === 0 ? users.filter((item) => item.status === "Active").length : "N/A",
                "new": index === 0 ? users.filter((item) => isNewTimeAgo(item.createdAt)).length : "N/A",
                "inactive": index === 0 ? users.filter((item) => item.status === "Inactive").length : "N/A",
            }

            newData.push(newObj);
        });

        await writeFile(growthFilePath, JSON.stringify(newData, null, 2));
        return res.status(200).json({ msg: "new month initialized" });
    }

    const newData = growthData.map((item, index) => {
        //update for the current week
        if (index + 1 === weekOfMonth()) {
            return {
                week: item.week,
                total: users.length,
                active: users.filter(u => u.status === "Active").length,
                new: users.filter(u => isNewTimeAgo(u.createdAt)).length,
                inactive: users.filter(u => u.status === "Inactive").length,
            };
        }
        return item;
    });


    await writeFile(growthFilePath, JSON.stringify(newData, null, 2));

    res.status(200).json({msg: "success", data: newData});
});

const updateSubscriptionData = asyncHandler(async (req, res) => {
    const { subscriptions } = req.body;

    if(!subscriptions.length) {
        return res.status(400).json({ message: "Subscription empty" });
    }

    const data = await readFile(subscriptionsFilePath, "utf-8");
    const subscriptionsData = JSON.parse(data);

    let currentMonth = new Date().getMonth();

    //for January
    if (currentMonth === 0) {
        const newData = [];

        subscriptionsData.forEach((item) => {
            let newObj = {
                "month": item.month,
                "basic": item.month === "January" ? subscriptions.filter((item) => item.name === "Basic").length : "N/A",
                "standard": item.month === "January" ? subscriptions.filter((item) => item.name === "Standard").length : "N/A",
                "premium": item.month === "January" ? subscriptions.filter((item) => item.name === "Premium").length : "N/A"
            }

            newData.push(newObj);
        });

        await writeFile(subscriptionsFilePath, JSON.stringify(newData, null, 2));
        return res.status(200).json({ msg: "subscriptionsData", data: newData});
    }

    //for other months
    currentMonth = months[currentMonth];

    const newData = [];

    subscriptionsData.forEach((item) => {
        let newObj = {
            "month": item.month,
            "basic": item.month === currentMonth  ? subscriptions.filter((item) => item.name === "Basic").length : item.basic,
            "standard": item.month === currentMonth  ? subscriptions.filter((item) => item.name === "Standard").length : item.standard,
            "premium": item.month === currentMonth  ? subscriptions.filter((item) => item.name === "Premium").length : item.premium
        }

        newData.push(newObj);
    });

    await writeFile(subscriptionsFilePath, JSON.stringify(newData, null, 2));
    res.status(200).json({msg: "success", data: newData});

});

const getRevenue = asyncHandler(async (req, res) => {
    const data = await readFile(revenueFilePath, "utf-8");
    const growthData = JSON.parse(data);
    res.status(200).json(growthData);
});

const getGrowthData = asyncHandler(async (req, res) => {
    const data = await readFile(growthFilePath, "utf-8");
    const growthData = JSON.parse(data);
    res.status(200).json(growthData);
});

const getSubscriptions = asyncHandler(async (req, res) => {
    const data = await readFile(subscriptionsFilePath, "utf-8");
    const subscriptionsData = JSON.parse(data);
    res.status(200).json(subscriptionsData);
});

const numWeeksInMonth = (year = new Date().getFullYear(), month = new Date().getMonth()) => {
    const firstDay = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();

    return Math.ceil((firstDay + totalDays) / 7);
};

function isNewTimeAgo(date) {
    const now = new Date();
    const seconds = Math.floor((now - new Date(date)) / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    const months = Math.floor(days / 30);

    return months <= 1;

}

const weekOfMonth = () => {
    const today = new Date();
    return Math.ceil(today.getDate() / 7);
}

module.exports = { updateRevenue, getRevenue, updateGrowthData, getGrowthData, updateSubscriptionData, getSubscriptions };