//this file is use for handling the data processig the data and generating the response

import User from "../model/userModel.js";

export const create = async (req,res) => {
    try {
        const newUser = new User(req.body);
        const {email} = newUser;
        const userExist = await User.findOne({email})
        if(userExist){
            return res.status(400).json({errorMessage:"User already exist"})
        }
        const savedData  = await newUser.save();
        res.status(200).json(savedData);


    }
    catch (error) {
        res.status(500).json({errorMessage:error.message})
    }
};

//for retrieving all the user data from DB
export const getAllUsers = async (req,res) => {
    try {
        const userData = await User.find();
        if(!userData || userData.length === 0){
            return res.status(404).json({message:"user data not found"})
        }
        res.status(200).json(userData);
    }
    catch (error) {
        res.status(500).json({errorMessage: error.message});
    }
};

//getting users by specific id

export const getUserById = async(req,res) =>{
    try{
        const id =req.params.id;
        const userExist = await User.findById(id);
        if(!userExist){
            return res.status(404).json({message:"user not found"})
        }
        res.status(200).json(userExist);

    }
    catch(error){
        res.status(500).json({errorMessage:error.message});
    }
};

//updating user information from the database
export const update = async (req,res)=>{
    try{
        const id =req.params.id;
        const userExist = await User.findById(id);
        if(!userExist){
            return res.status(404).json({message:"user not found "});
        }
        const updatedData = await User.findByIdAndUpdate(id ,req.body,{
            new:true
        })
        res.status(200).json(updatedData);
    }
    catch(error){
        res.status(500).json({errorMessage:error.message});

    }
}

//for the deleting the user
export const deleteUser = async (req,res)=>{
    try{
        const id = req.params.id;
        const userExist = await User.findById(id);
        if(!userExist){
            return res.status(404).json({message:"user not found"});
        }
        await User.findByIdAndDelete(id);
        res.status(200).json({message:"user deleted successfully"})
    }
    catch(error){
        res.status(500).json({errorMessage:error.message});

    }
}