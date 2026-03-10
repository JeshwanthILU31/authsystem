require('dotenv').config()
const express = require('express')
const authRoutes = require('./routes/auth-routes')
const connectToDB = require('./database/db') 

const app = express()
const PORT = process.env.PORT || 3004 


//middleware 
app.use(express.json())

app.use('/api/auth',authRoutes)

const startServer = async () => {
    try{
       await connectToDB()
       app.listen(PORT,()=>{
        console.log(`Server is now running at PORT ${PORT}`);
       })
    }catch(e){
        console.error(`Server startup failed:`,e)
    }
}

startServer()