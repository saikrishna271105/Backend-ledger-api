const userModel = require('../models/user.model')
const jwt = require('jsonwebtoken')
const emailService = require('../services/email.service')

async function RegisterUser(req,res){
    const {email,username,password} = req.body

    const isUserExists = await userModel.findOne({
        $or:[
            {email},
            {username} 
        ]
    })

    if(isUserExists){
        return res.status(422).json({
            message:"Email or username is already used",
            status:"failed"
        })
    }
    const user = await userModel.create({
        email,
        username,
        password
    })

    const token = jwt.sign({userId:user._id},process.env.JWT_SECRET,{
        expiresIn:'3d'
    })

    res.cookie("token",token)

    res.status(201).json({
        message:"User registered successfully",
        status:"Success"
    })

    await emailService.sendRegistrationEmail(email,username)

}

async function LoginUser(req,res){
    const {email,password} = req.body

    const user = await userModel.findOne({email}).select("+password")

    if(!user){
        return res.status(404).json({
            message:"User not found",
            status:"failed"
        })
    }

    const isPasswordCorrect = await user.comparePassword(password)

    if(!isPasswordCorrect){
        return res.status(401).json({
            message:"Invalid credentials",
            status:"failed"
        })
    }

    const token = jwt.sign({userId:user._id},process.env.JWT_SECRET,{
        expiresIn:'3d'
    })

    res.cookie("token",token)

    res.status(200).json({
        message:"User logged in successfully",
        status:"Success"
    })

}

module.exports = {RegisterUser,LoginUser}