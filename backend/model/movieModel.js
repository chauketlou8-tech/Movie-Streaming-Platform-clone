const mongoose = require('mongoose');

const EpisodeSchema = new mongoose.Schema({
    title: { type: String, required: true },
    duration: { type: Number, required: true },
    description: { type: String, required: true },
    releaseDate: { type: Date, required: true },
});

const MovieSchema = new mongoose.Schema(
    {
        title: { type: String, required: true },
        type: { type: String, enum: ["Movie", "TV Show"], required: true },
        genre: { type: [String], required: true },
        releaseDate: { type: Date, required: true },

        rating: {
            average: { type: Number, default: 0, min: 0, max: 10 },
            count: { type: Number, default: 0 },
        },

        images: { type: [String], required: true },

        details: {
            director: { type: String, required: true },
            cast: { type: [String], required: true },
            language: { type: String, required: true },
            ageRating: { type: String, required: true },
            duration: { type: Number },
        },

        description: { type: String, required: true },

        status: { type: String, required: true, enum: ["draft", "published", "scheduled"] },

        episodes: {
            type: [EpisodeSchema],
            default: undefined,
        },
    },
    { timestamps: true }
);

const movieModel = mongoose.model('Movie', MovieSchema);

module.exports = movieModel;
