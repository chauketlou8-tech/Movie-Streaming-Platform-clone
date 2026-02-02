import axios from "axios";

const populateSubscriptionData = async (subscriptions) => {
    try {
        const { data } = await axios.post("/api/charts/update/subscriptions", { subscriptions });
        return data;
    } catch (err) {
        console.error("Failed to update subscriptions", err);
        return null;
    }
};

export default populateSubscriptionData;