import axios from "axios";

const getSingleUser = async (id) => {
    try {
        const token = localStorage.getItem("token");

        return await axios.get(`/api/user/admin/users/${id}`, {
            headers: {
                Authorization: `Bearer ${token}`,
            }
        })
    }
    catch (error) {
        console.log(error);
        return null;
    }
}

export default getSingleUser;