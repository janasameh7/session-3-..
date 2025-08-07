const User = require("../models/user.models");
const bcrypt = require("bcryptjs");
const JWT = require("jsonwebtoken");
const fs = require("fs");
const path = require("path");

const getAllUsers = async (req,res)=>{
    try{
        const users = await User.find({},{password:false, __v:false});
        res.status(200)
        .json({
            status:"success",
            length:users.length,
            data:{users},
        });
    }catch (error){
        res.status(400)
        .json({status:"fail",message:error.message});
    }
};

const signup = async (req, res) => {
  try {
    let { password, confirmPassword, photo, name, email } = req.body;
    console.log(req.body)
    if (password !== confirmPassword) {
      if (req.file) {
        fs.unlinkSync(path.join(__dirname, "..", "uploads", req.file.filename));
      }
      return res.status(400).json({
        status: "fail",
        message: "Passwords do not match",
      });
    }
 
    const existingUser = await User.findOne({ email: email });
    if (existingUser) {
      if (req.file) {
        fs.unlinkSync(path.join(__dirname, "..", "uploads", req.file.filename));
      }
      return res.status(400).json({
        status: "fail",
        message: "User already exists",
      });
    }
 
    photo = req.file.filename;
 
    const user = await User.create({ name, email, password, photo });
 
    // jwt
    const token = JWT.sign(
      { id: user._id, name: name },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );
 
    res
      .status(201)
      .json({ status: "success", token: token, data: { user: user } });
  } catch (error) {
    if (req.file) {
      fs.unlinkSync(path.join(__dirname, "..", "uploads", req.file.filename));
    }
    res
      .status(400)
      .json({ status: "fail", message: `Error in Sign up ${error.message}` });
  }
};
 
 

const login = async (req,res)=>{
    try{
        const {email,password}= req.body;

        if(!email || !password){
            return res.status(400).json({status:"fail",message:"Email or Password is missing"});
        }
        const existingUser = await User.fineOne({email:email});
            if(!existingUser){
                return res.status(404).json({status: "fail",message:"User not found"});
            }
            const matchedPassword = await bcrypt.compare(password,existingUser.password);
            if(!matchedPassword){
                return res.status(400).json({status:"fail",message:"Password is wrong"});
            }
            const token = JWS.sign(
                {id: existingUser._id, name: existingUser.name },
           process.env.JWT_SECRET,
   {expiresIn: process.env.JWT_EXPIRES_IN}
     );
     res.status(200),json({
        status:"success", token:token, data:{user:existingUser.name,email}})
    
    
     res.status(200).json({status:"success",data:{favMovies:existingUser.favMovies}});

    }catch(error){
        res.status(400).json({status:"fail",message:`Error in signup ${error.message}`});
    };
};

const addMovieToFav = async (req,res)=>{
    try{
        const {movieId} = req.body;
        const userId = req.userId;

        if(!movieId){
            return res.status(400).json({status:"fail",message: "Movie Id Required"});
        }
        const user = await user.findbyId(userId);
        if(!user){
         return res.status(400).json({status:"fail",message: "User Id Required"});
        }
        if(!user.favMovies.includes(movieId)){
        user.favMovies.push(movieId);
        await user.save();
        } 
        res.status(200).json({ status: "success", data: { favMovies: user.favMovies } });
    }catch(error){
        res.status(400).json({status:"fail",message:`Error in signup ${error.message}`});
    }
}

const protectRoutes = async (req,res,next)=>{
    try{
        const token = req.headers.authorization;

        if(token && token.startsWith("Bearer")){
            token = token.split(" ")[1];
        }
        if(!token){
            return res.status(400).json({status:"fail",message:"You are not logged in"});

        }
        const decodedToken = JWT.verify(token,
           process.env.JWT_SECRET);
            req.userId= decodedToken.id;
            next();
    }
    catch(error){
        res.status9401
.json({status:"fail", message:error.message});  
  }
}

module.exports = {signup, getAllUsers, login, addMovieToFav, protectRoutes};