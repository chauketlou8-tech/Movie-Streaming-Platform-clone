import axios from "axios";

const populateGrowthData = async (users) => {
    try {
        const { data } = await axios.post("/api/charts/update/growth", { users });
        return data;
    } catch (err) {
        console.error("Failed to update revenue", err);
        return null;
    }
};

export default populateGrowthData;