import axios from "axios";
import { readFile } from "fs/promises";

const addMovie = async () => {
    try {
        const data = await readFile("./public/movies.json", "utf-8");
        const movies = JSON.parse(data);

        const token = "MY TOKEN";

        await axios.delete("http://localhost:3001/api/user/movies", {
            headers: { Authorization: `Bearer ${token}` },
        });

        await axios.post("http://localhost:3001/api/user/movies", movies, {
            headers: { Authorization: `Bearer ${token}` },
        });

        console.log("Movies added successfully!");
    } catch (err) {
        console.error(err);
    }
};

void addMovie();
