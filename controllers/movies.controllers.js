const Movie = require("../models/movies.models");
const mongoose = require ("mongoose");

const createMovie = async (req,res)=>{
    try{
        const movie = await Movie.create(req.body);
        res.status(201).json({status:"success", data:{movie: movie}})
    }catch(error){
        res.status(400).json({status:"fail", message: error.message})
    }
}

const getAllMovies = async (req,res)=>{
    try{
        const page = +req.query.page || 1;
        const limit = +req.query.limit || 5;
        const skip = (page - 1)* limit;
        const movie = await Movie.find().skip(skip).limit(limit);

        res.status(200).json({
            status:"success",
            length: movie.length,
            data: {movie: movie},
        })
    }catch(error){
        res.status(404).json({status:"fail", message:error.message});
    }
}

const getMovieById = async(req,res)=>{
    if(!mongoose.Types.ObjectId.isValid(req.params.id)){
       return res.status(400).json({status:"error", message: "Invalid ID"})
    }
    try{
        const movie = await Movie.findById (req.params.id);
        if(!movie){
           return res.status(404).json({status:"error", message: "Not Found"});
    
        }
        res.status(200).json({status:"success", data: {movie:movie}});
    }catch(error){
        res.status(500).json({status:"error", message:error.message});
    }
}

const updateMovie = async(req,res)=>{
    try{
       const updatedMovie = await Movie.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new: true,
        runValidators: true}) ;
        res.status(200).json({status:"success", data: {movie: updatedMovie}}) ;   
    }
    catch(error){
        res.status(500).json({status:"error", message:error.message});
    }
}

const deleteMovie = async(req,res)=>{
    try{
        const deletedMovie = await Movie.findByIdAndDelete(req.params.id);
        res.status(200).json({status:"success", data:{movie: deletedMovie}});
    }catch(error){
        res.status(500).json({status:"error", message:error.message}); 
    }
}

module.exports = {
    createMovie,
    getAllMovies,
    getMovieById,
    updateMovie,
    deleteMovie,
};