const express = require('express')
const User = require('../models/User')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

const registerUser = async(req,res)=>{
    try{
       //extract the user info 
        const {username,email,password,role} = req.body
        
        
       //check if user already exists 
        const checkIfExistingUser = await User.findOne({$or:[{username},{email}]})
        if(checkIfExistingUser){
            return res.status(400).json({
                success:false,
                message:"UserName or Email is already exists! Please try with different credentials"
            })
        }

       //hash the user password
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password,salt)


       //create a new user and save it to the database
       const newCreatedUser = new User({
        username,
        email,
        password:hashedPassword,
        role:role || 'user'
       })

       await newCreatedUser.save()

       if(newCreatedUser){
        return res.status(201).json({
            success: true,
            message:`${username} Registered Successfully`
        })
       }else{
        res.status(400).json({
            success: false,
            message:"Unable to register the user! Please try again"
        })
       }
    }catch(e){
        console.log(err);
        return res.status(500).json({
            success: false,
            message:"Some thing went wrong! Please try again"
        })    
    }
}


const loginUser = async(req,res)=>{
    try{
   //extract the credentials from the req body 
    const {username,password} = req.body
   //find if the user exists in the database or not
   const user = await User.findOne({username})

   if(!user){
    return res.status(401).json({
        success: false,
        message:"User doesn't exists!"
    })
   }

   //check if the password is correct or not 
    const isPasswordMatched = await bcrypt.compare(password,user.password)
    if(!isPasswordMatched){
        return res.status(400).json({
            success: false,
            message:"Incorrect password! try with valid credentials"
        })
    }

   //then create jwtToken  
   const accessToken = jwt.sign({
    userId: user._id,
    username: user.username,
    role: user.role,
   },process.env.JWT_SECRET_KEY,{expiresIn:'30m'})
   
   res.status(200).json({
    success: true,
    message:'Logged In successfully',
    accessToken
   })
    }catch(e){
        console.log(e)
        return res.status(500).json({
            success: false,
            message:"Some thing went wrong! Please try again later"
        })
    }
}

module.exports = {registerUser,loginUser}