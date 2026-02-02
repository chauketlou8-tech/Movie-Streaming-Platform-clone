import axios from 'axios';

const getCurrentUser = async () => {
    try {
        const token = localStorage.getItem("token");

        return await axios.get("/api/user", {
            headers: {
                Authorization: `Bearer ${token}`,
            }
        })
    }
    catch (error) {
        console.error(error);
    }
}

export default getCurrentUser;