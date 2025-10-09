const express=require('express')
const controllers=require('../controllers/leads')
const routers=express()
routers.post('/createLeads',controllers.CreateLeads).get('/getLeads',controllers.GetLeads).put('/updateLeads/:ids',controllers.UpdateLeads).delete('/deleteLead',controllers.DeleteLeads).get('/filtersLead',controllers.Filters).get('/viewhistory',controllers.LeadsHistory)
module.exports=routers