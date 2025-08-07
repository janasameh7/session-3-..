const moviesControllers = require("../controllers/movies.controllers");
const express = require("express");
const userControllers = require("../controllers/user.controllers");

const router = express.Router();

router.route("/")
.post(moviesControllers.createMovie )
.get(moviesControllers.getAllMovies,userControllers.protectRoutes);

router.route("/:id")
.get(moviesControllers.getMovieById )
.patch(moviesControllers.updateMovie )
.delete(moviesControllers.deleteMovie);


module.exports = router;