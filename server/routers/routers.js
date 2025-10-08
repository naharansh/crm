const express=require('express')
const routers=express()
const controllers=require('../controllers/controller.js')
const middleWare=require('../middlewares/middleware.js')
routers.post('/registration',controllers.CreateUser).post('/login',controllers.LoginUser).post('/passwordReset',middleWare.Protected,controllers.ResetPasword)
module.exports=routers;