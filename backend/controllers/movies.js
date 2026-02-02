const asyncHandler = require("../middleware/asyncHandler");
const Movies = require("../model/movieModel");

const getAllMovies = asyncHandler(async (req, res) => {
    const movies = await Movies.find({});
    res.status(200).json(movies);
});

const addMovies = asyncHandler(async (req, res) => {
    const movies = req.body;

    if (!Array.isArray(movies) || movies.length === 0) {
        return res.status(400).json({
            error: "No movies added, please add at least one movie",
        });
    }

    const createdMovies = await Movies.insertMany(movies);

    res.status(201).json(createdMovies);
});

const getSingleMovie = asyncHandler(async (req, res) => {
    const movie = await Movies.findById(req.params.id);

    if (!movie) {
        return res.status(404).json({
            error: "Movie not found",
        })
    }

    return res.status(200).json(movie);
});

const deleteMovie = asyncHandler(async (req, res) => {
    const id = req.params.id;

    const deletedMovie = await Movies.findByIdAndDelete(id);

    if (!deletedMovie) {
        return res.status(404).json({
            error: "Movie not found",
        })
    }

    res.status(200).json(deletedMovie);
});

const deleteAllMovies = asyncHandler(async (req, res) => {
    await Movies.deleteMany({});

    res.status(200).json({
        success: true,
    })
})

module.exports = {
    getAllMovies,
    addMovies,
    deleteMovie,
    getSingleMovie,
    deleteAllMovies
};
