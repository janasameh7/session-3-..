const mongoose = require("mongoose");

const movieSchema = new mongoose.Schema({
    name: {
     type: String,
     required: [true,"Movie Name is required"],
     unique: true,
     trim: true,
    },
    language:{type: String,
        required:[true,"Lnaguage is required"],
        enum:["English","Arabic","French"],
    },
    createdAt: {
        type: Date,
        default: Date.now()
    },
    actors:{
        type: [String]
    },
    description: {type: String},
    duration: {type: Number,
     required: [true,"Duration is required"],
     max:[500, "Max duration is 500"]
    },
    ratings: {type: Number, default: 1.0},
    totalRatings: {
        type: Number,
    },
    releaseYear: {
        type: Number,
        required:[true,"Release year is required"]
    }
});
const Movie = mongoose.model("Movie", movieSchema);

module.exports = Movie;