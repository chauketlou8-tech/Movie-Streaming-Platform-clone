import axios from "axios";

const getMovies = async () => {
    try {
        const token = localStorage.getItem("token");

        return await axios.get("api/user/movies", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
    }
    catch (error) {
        console.log(error);
        return null;
    }
}

export default getMovies;