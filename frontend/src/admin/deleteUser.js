import axios from "axios";

const deleteUser = async (id) => {
    try {
        const token = localStorage.getItem("token");

        await axios.delete(`/api/user/admin/users/${id}`, {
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

export default deleteUser;