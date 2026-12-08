const mongoose = require('mongoose')

const ledgerSchema = new mongoose.Schema({
    account:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'account',
        required:[true,"Account is required for every ledger entry"],
        index:true,
        immutable:true
    },
    amount:{
        type:Number,
        required:[true,"Amount is required for every ledger entry"],
        immutable:true
    },
    transaction:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'transaction',
        required:[true,"Transaction is required for every ledger entry"],
        index:true,
        immutable:true
    },  
    type:{
        type:String,
        enum:{  
            values:["CREDIT","DEBIT"],
            message:"Ledger type is either credit or debit"
        },
        required:[true,"Type is required for every ledger entry"],
        immutable:true
    }           
})

function PreventLedgeModification(){
    throw new Error("Ledger entry is immutable and cannot be modified")
}

ledgerSchema.pre('findOneAndUpdate',PreventLedgeModification)
ledgerSchema.pre('updateOne',PreventLedgeModification)
ledgerSchema.pre('updateMany',PreventLedgeModification)
ledgerSchema.pre('update',PreventLedgeModification)
ledgerSchema.pre('insertMany',PreventLedgeModification)
ledgerSchema.pre('findOneAndDelete',PreventLedgeModification)
ledgerSchema.pre('deleteOne',PreventLedgeModification)
ledgerSchema.pre('deleteMany',PreventLedgeModification)
ledgerSchema.pre('remove',PreventLedgeModification)
ledgerSchema.pre('findOneAndRemove',PreventLedgeModification)
ledgerSchema.pre('findOneAndReplace',PreventLedgeModification)
ledgerSchema.pre('replaceOne',PreventLedgeModification)

const ledgerModel = mongoose.model("ledger",ledgerSchema)

module.exports = ledgerModel