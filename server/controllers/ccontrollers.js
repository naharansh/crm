const Companies = require("../schema/companies");

exports.CreateCompanies = async (req, res) => {
    try {
        const { name, user_id, owner_name, phone, address } = req.body
        console.log('Uploaded file:', req.file); // Should not be undefined
        const imagePath = req.file ? `H:/New folder/${req.file.filename}` : null;
        console.log('Uploaded file:', req.file);
        const result = await Companies.create({
            name,
            user_id,
            owner_name,
            phone,
            address,
            logo: imagePath
        })
        console.log(result)
        res.status(200).json({
            status: 'success',
            result
        })
    } catch (error) {
        res.status(400).json({
            status: 'error',
            message: error.message
        })
    }
}
exports.UpdateCompanies = async (req, res) => {
    try {
        const { id } = req.params
        const result = await Companies.findByPk(id)
        if(!result)
        {
            return res.status(400).json({
                status:'error',
                message:'data does not found'
            })
        }
        const updateddata=await Companies.update(req.body,{
            where:{id}
        })
    if(!updateddata)
    {
        return res.status(400).json({
            status:'error',
            message:'data cannot be updated'
        })
    }
        res.status(200).json({
            status:'success',
            updateddata
        })
    } catch (error) {
         res.status(400).json({
            status:'error',
            message:error.message
        })
    }

}