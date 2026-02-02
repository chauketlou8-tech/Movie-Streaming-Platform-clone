import axios from "axios";

const getStorageData = async () => {
    try{
        const token = localStorage.getItem("token");

        const { data } = await axios.get("/api/user/admin/users/storage", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        return data;
    }
    catch(err){
        console.error(err);
        return null;
    }
}

export default getStorageData;