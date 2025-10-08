const express=require('express')
const routers=express.Router()
const middle=require('../middlewares/middleware')
const controllers=require('../controllers/serviceleads')
routers.post('/createService',middle.Protected,controllers.CreateLeads)
module.exports=routers;