const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");
const { getAllMovies, addMovies, deleteMovie, getSingleMovie, deleteAllMovies } = require("../controllers/movies");

/*THESE ARE THE ADMIN ROUTES*/
//get all movies and add movies
router.route("/").get(authMiddleware, adminMiddleware, getAllMovies).post(authMiddleware, adminMiddleware, addMovies);
//delete all movies
router.route("/").delete(authMiddleware, adminMiddleware, deleteAllMovies);

//delete movie and get a single movie
router.route("/:id").delete(authMiddleware, adminMiddleware, deleteMovie).get(authMiddleware, getSingleMovie);

module.exports = router;