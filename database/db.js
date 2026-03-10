
const mongoose = require('mongoose')

const connectToDb = async()=>{
    try{
      const conn = await mongoose.connect(process.env.MONGO_URI)
       console.log(`MongoDb Connected: ${conn.connection.host}`)
    }catch(err){
        console.error("MongoDB connection failed",err.message)
        process.exit(1)
    }
}

module.exports = connectToDb