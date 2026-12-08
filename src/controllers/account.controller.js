const accountModel = require('../models/account.model')

async function createAccount(req,res){
    const userexist = req.user
    if(!userexist){ 
        return res.status(400).json({
            message:"User not found",
            status:"failed"
        })
    }

    const account = await accountModel.create({
        user:userexist._id
    })

    res.status(201).json({
        message:"Account is created",
        account
    })
}

async function getAllAccounts(req,res){
    const accounts = await accountModel.find({
        user:req.user._id
    })

    res.status(200).json({
        message:"Accounts fetched successfully",
        accounts
    })

}

async function getBalance(req,res){
    const id = req.params.id

    const account = await accountModel.findOne({
        _id:id
    })

    const balance = await account.getBalance()

    res.status(200).json({
        message:"Balance fetched successfully",
        balance
    })


}

module.exports = {createAccount,getAllAccounts,getBalance}