import axios from "axios";

const createUser = async (user) => {
    try {
        const { data } =  await axios.post("/api/user/register", user);
        const token = data.token;

        localStorage.setItem("token", token);

        return data;
    }
    catch (e) {
        const message = e.response?.data?.message || "Something went wrong";

        throw new Error(message);
    }
}

export default createUser;