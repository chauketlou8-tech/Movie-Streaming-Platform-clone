import axios from "axios";

const createUser = async (user) => {
    try {
        const token = localStorage.getItem("token");

        const { data } =  await axios.post("/api/user/admin/users/createUser", user, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        return data;
    }
    catch (e) {
        const message = e.response?.data?.message || "Something went wrong";

        throw new Error(message);
    }
}

export default createUser;