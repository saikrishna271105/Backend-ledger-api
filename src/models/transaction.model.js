const mongoose = require('mongoose')

const transactionSchema = new mongoose.Schema({
    fromAccount:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'account',
        required:[true,"From account is required for every transaction"],
        index:true
    },
    toAccount:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'account',
        required:[true,"To account is required for every transaction"],
        index:true
    },
    status:{
        type:String,
        enum:{ 
            values:["PENDING","SUCCESS","FAILED","REVERSED"],
            message:"Transaction status is either pending,success,failed or reversed"
        },
        default:"PENDING"
    },
    amount:{
        type:Number,
        required:[true,"Amount is required for every transaction"],
        min:[1,"Amount should be greater than 0"]
    },
    idempotencyKey:{
        type:String,
        required:[true,"Idempotency key is required for every transaction"],
        index:true,
        unique:[true,"Idempotency key should be unique for every transaction"]
    }
},{
    timestamps:true
})

const transactionModel = mongoose.model("transaction",transactionSchema)

module.exports = transactionModel