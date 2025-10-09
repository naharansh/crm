const express=require('express')
const routers=express.Router()
const middle=require('../middlewares/middleware')
const controllers=require('../controllers/serviceleads')
routers.post('/createService',middle.Protected,controllers.CreateLeads).get('/ALLServices',controllers.AllLeads).delete('/deleteService/:id',controllers.DeleteLeads).put('/updateServices/:id',controllers.UpdateLeads)
module.exports=routers;