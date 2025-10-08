const Services = require("../schema/services")

exports.CreateLeads=async (req,res) => {
    const {name}=req.body
    const users=req.users
    if (!req.body) {
        return res.status(400).json({status:'error',message:'fields are required'})        
    }
    const result=await Services.create({
        name,

    })
}