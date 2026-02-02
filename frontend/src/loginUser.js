import axios from "axios";

const loginUser = async (email, password) => {
    try {
        const { data } = await axios.post("api/user/login", { email, password });
        const token = data.token;

        localStorage.setItem("token", token);

        return data;
    }
    catch (error) {
        const message = error.response?.data?.message || "Something went wrong";

        throw new Error(message);
    }
}

export default loginUser;