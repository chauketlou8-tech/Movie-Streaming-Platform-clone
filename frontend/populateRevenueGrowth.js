import axios from "axios";

const populateRevenueGrowth = async (revenue) => {
    try {
        await axios.post("/api/charts/update/revenue", { revenue });
    } catch (err) {
        console.error("Failed to update revenue", err);
        return null;
    }
};

export default populateRevenueGrowth;