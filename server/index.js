const express=require('express')
const app=express()
const dotenv=require('dotenv').config({path:'./config/config.env'})
const routers=require('./routers/routers.js')
const crouters=require('./routers/croutes.js')
const  lrouters=require('./routers/leads.js')
const  srouters=require('./routers/serviceleads.js')

const sequelize = require("./config/db");
const cookieParser=require('cookie-parser')
app.use(express.json())
app.use(cookieParser())
app.use('/uploads',express.static('uploads'))
app.use('/api/v1/',crouters)
app.use('/api/v1/',routers)
app.use('/api/v1',lrouters)
app.use('/api/v1',srouters)
sequelize.sync({ alter: true })
  .then(() => console.log("✅ Tables synced"))
  .catch(err => console.error("❌ Sync error:", err));
const PORT=process.env.PORT
app.listen(PORT,()=>{
    //  Connection()
    console.log('server is started')
})
