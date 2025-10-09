const express=require('express')
const middle=require('../middlewares/middleware.js')
const controllers=require('../controllers/status_controllers.js')
const routers=express.Router()
routers.post('/createstatus_type',middle.Protected,controllers.CreateStatus).get('/getstatus_type',controllers.GetAllStatus).patch('/updatestatus/:id',controllers.UpdateStatus).delete('/delete/:id',controllers.DeleteStatus)
module.exports=routers