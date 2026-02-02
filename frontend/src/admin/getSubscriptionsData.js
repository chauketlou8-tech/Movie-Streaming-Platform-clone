import axios from "axios";

const getSubscriptionsData = async () => {
    try {
        const token = localStorage.getItem("token");

        const response = await axios.get("/api/user/subscriptions", {
            headers: { Authorization: `Bearer ${token}` }
        });
        return response.data;
    } catch(err) {
        console.log(err);
        return { subscriptionsData: [] };
    }
}

export default getSubscriptionsData;