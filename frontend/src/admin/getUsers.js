import axios from "axios";

const getUsers = async () => {
    try {
        const token = localStorage.getItem("token");

        return await axios.get("/api/user/admin/users", {
            headers: {
                Authorization: `Bearer ${token}`,
            }
        });
    }
    catch (error) {
        console.error(error);
        return null;
    }
}

export default getUsers;