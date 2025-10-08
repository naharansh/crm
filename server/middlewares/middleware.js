const utils=require('util')
const json=require('jsonwebtoken')
const Users = require('../schema/users')
exports.Protected=async (req,res,next) => {
    try {
        const token=req.cookies?.token
        if(!token)
        {
            return res.status(400).json({
                status:'error',
                message:'token not found'
            })
        }
        
        console.log(token)
        const decoded=await utils.promisify(json.verify)(token,process.env.SCREAT_KEY)
        console.log(decoded)
        const users=await Users.findByPk(decoded.password)
        if(!users)
        {
            return res.status(400).json({
                status:'error',
                message:'user does not found'
            })
        }
        req.user=users
        next()
    } catch (error) {
      res.status(400).json({
                status:'error',
                message:error.message
            })   
    }
}