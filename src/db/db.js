const mongoose = require('mongoose')

async function connectDB(){
    try{
        await mongoose.connect(process.env.MONGO_URI)
    }
    catch(err){
        console.log('Failed to connect to database')
        process.exit(1)
    }
}

module.exports  = connectDB