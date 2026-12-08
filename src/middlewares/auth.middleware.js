const userModel  = require("../models/user.model")
const jwt = require('jsonwebtoken')

async function authMiddleware(req,res,next){
    const token = req.cookies.token || req.headers.authorization?.split(" ")[1]

    if(!token){
        return res.status(401).json({
            message:"You are unauthorized! No token",
            status:"failed"
        })
    }

    try{
        const decoded = jwt.verify(token,process.env.JWT_SECRET)
        const user = await userModel.findOne({
            _id:decoded.userId
        })
        req.user=user

        next()
    }
    catch(err){
        return res.status(401).json({
            message:"You are unauthorized! Invalid token",
            status:"Failed"
        })
    }
}

async function authSystemUserMiddleware(req,res,next){
    const token = req.cookies.token || req.headers.authorization?.split(" ")[1]

    if(!token){
        return res.status(401).json({
            message:"You are unauthorized! No token",
            status:"failed"
        })
    }

    try{
        const decoed = jwt.verify(token,process.env.JWT_SECRET)

        const user = await userModel.findOne({
            _id:decoed.userId
        })

        if(user.systemUser === false){
            return res.status(403).json({
                message:"You are unauthorized! Not a system user",
                status:"Failed"
            })
        }

        req.user=user
        next()

    }
    catch(err){
        return res.status(401).json({
            message:"You are unauthorized! Invalid token",
            status:"Failed"
        })
    }
}

module.exports = {authMiddleware,authSystemUserMiddleware}