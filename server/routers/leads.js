const express=require('express')
const controllers=require('../controllers/leads')
const routers=express()
routers.post('/createLeads',controllers.CreateLeads).get('/getLeads',controllers.GetLeads).put('/updateLeads/:ids',controllers.UpdateLeads)
module.exports=routers