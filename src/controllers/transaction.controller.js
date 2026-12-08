const transactionModel = require('../models/transaction.model')
const accountModel = require('../models/account.model')
const ledgerModel = require('../models/ledger.model')
const emailService = require('../services/email.service')
const userModel = require('../models/user.model')
const mongoose = require('mongoose')

/*

 - Validate the request body to ensure that all required fields are present and valid.
 - Validate idempotency key to ensure that the same transaction is not processed multiple times.
 - Check account status
 - Derive sender balance and check if it is sufficient for the transaction amount.
 - Create a new transaction document in the database with the status set to "PENDING".c
 - Create a debit ledger entry
 - Create a credit ledger entry
 - Mark transaction complete and update the status to "SUCCESS" in the transaction document.
 - Commit the transaction to the database and return a success response to the client.
 - Send email notifications to both the sender and receiver of the transaction, informing them of the successful transfer.
*/

async function createTransaction(req,res){
    const {fromAccount,toAccount,amount,idempotencyKey} = req.body

    if(!fromAccount || !toAccount || !amount || !idempotencyKey){
        return res.status(400).json({
            message:"Missing required fields",
            status:"failed"
        })
    }

    const fromUserAccount = await accountModel.findOne({
        _id:fromAccount
    })

    const toUserAccount = await accountModel.findOne({
        _id:toAccount
    })

    if(!fromUserAccount || !toUserAccount){
        return res.status(400).json({
            message:"Invalid sender or receiver account details",
            status:"Failed"
        })
    }

    const transactionAlreadyExists = await transactionModel.findOne({
        idempotencyKey:idempotencyKey
    })

    if(transactionAlreadyExists){
        if(transactionAlreadyExists.status == 'PENDING'){
            return res.status(200).json({
                message:"Transaction is already in progress",
                transaction:transactionAlreadyExists
            })
        }

        if(transactionAlreadyExists.status == 'SUCCESS'){
            return res.status(200).json({
                message:"Transaction is already completed",
                transaction:transactionAlreadyExists
            })
        }

        if(transactionAlreadyExists.status == 'FAILED'){
            return res.status(500).json({
                message:"Transaction is already failed",
            })
        }

        if(transactionAlreadyExists.status == 'REVERSED'){  
            return res.status(500).json({
                message:"Transaction is already reversed",
                transaction:transactionAlreadyExists
            })
        }
    }

    if(fromUserAccount.status !== 'ACTIVE' || toUserAccount.status !=='ACTIVE'){
        return res.status(500).json({
            message:"Sender or receiver account is not active"
        })
    }

    const balance = await fromUserAccount.getBalance()

    if(balance < amount){
        return res.status(400).json({
            message:`Insufficient balance. Current balance is ${balance},required balance is ${amount}`,
            status:"failed"
        })
    }

    const session = await mongoose.startSession()
    await session.startTransaction()

    const transaction = new transactionModel({
        fromAccount,
        toAccount,
        amount,
        idempotencyKey,
        status:"PENDING"
    })

    const debitLedgetEntry = await ledgerModel.create([{
        account:fromUserAccount._id,
        amount,
        type:"DEBIT",
        transaction:transaction._id
    }], {session})
    

    const creditLedgerEntry = await ledgerModel.create([{
        account:toUserAccount._id,
        amount,
        type:"CREDIT",
        transaction:transaction._id
    }], {session})

    transaction.status = "SUCCESS"

    await transaction.save({session})

    await session.commitTransaction()
    session.endSession()

    await emailService.sendTransactionEmail(req.user.email,req.user.username,amount,toAccount)

    res.status(201).json({
        message:"Transaction is successful",
        transaction
    })      

}

async function createInitialFundsTransaction(req,res){
    const {toAccount, amount, idempotencyKey} = req.body;

    if(!toAccount || !amount || !idempotencyKey){
        return res.status(400).json({
            message:"All fields required",
            status:"failed"
        })
    }

    const userAccount = await accountModel.findOne({
        _id:toAccount
    })

    if(!userAccount){
        return res.status(400).json({
            message:"Invalid account details",
            status:"Failed"
        })
    }

    const fromAccount = await accountModel.findOne({
        user: req.user._id
    })

    if(!fromAccount){
        return res.status(400).json({
            message:"Invalid system user account details",
            status:"Failed"
        })
    }   

    const session = await mongoose.startSession()
    await session.startTransaction()

    const transaction = new transactionModel({
        fromAccount:fromAccount._id,
        toAccount,
        amount,
        idempotencyKey,
        status:"PENDING"
    })

    const debitLedgerEntry = await ledgerModel.create([{
        account:fromAccount._id,
        amount,
        type:"DEBIT",
        transaction:transaction._id
    }],{session})

    const creditLedgerEntry = await ledgerModel.create([{
        account:userAccount._id,
        amount,
        type:"CREDIT",
        transaction:transaction._id
    }],{session})

    transaction.status = "SUCCESS"

    await transaction.save({session})

    await session.commitTransaction()
    session.endSession()

    res.status(201).json({
        message:"Initial funds transaction is successful",
        transaction
    })

}

module.exports = {createTransaction,createInitialFundsTransaction}