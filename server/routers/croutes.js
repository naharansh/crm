const multer=require('multer') 
const path=require('path')
const express=require('express')
const routers=express()
const controllers=require('../controllers/ccontrollers.js')
const storage=multer.diskStorage({
                destination:'uploads/',
                filename:(req,file,cb)=>{
                    cb(null,Date.now()+path.extname(file.originalname))
                }
            })
            const uploads=multer({storage})
routers.post('/companies',uploads.single('image'),controllers.CreateCompanies).put('/updateCompanies/:id',controllers.UpdateCompanies)
module.exports=routers;