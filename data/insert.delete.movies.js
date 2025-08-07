const connectDB = require("../config/db");
const moviesData = require("./movies.json");
const Movie = require("../models/movies.models");

const insertMovies = async ()=>{
    try{
        await connectDB();
        await Movie.insertMany(moviesData);
        console.log("Movies insreted successfully");
    }catch(error){
        console.log("Error in insert movies", error.message);
    }
};

const deleteMovies = async ()=>{
    try{
        await connectDB();
        await Movie.deleteMany(moviesData);
        console.log("Movies deleted successfully");
    }catch(error){
        console.log("Error in delete movies", error.message);
        process.exit(1);
    }
};

if(process.argv[2]=== "--insert"){
    insertMovies();
}else if (process.argv[2]==="--delete"){
    deleteMovies();
}else {
    console.log("Unknown command");
    process.exit();
};

