import axios from "axios";

const updateUser = async (id, user) => {
    try {
        const token = localStorage.getItem("token");

        return await axios.patch(`/api/user/admin/users/${id}`, user, {
            headers: {
                Authorization: `Bearer ${token}`,
            }
        });
    }
    catch (error) {
        console.log(error);
        return null;
    }
}

export default updateUser;