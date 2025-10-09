const Services = require("../schema/services")

exports.CreateLeads = async (req, res) => {
    const { name } = req.body
    const users = req.user.id
    console.log(users)
    try {
        if (!req.body) {
            return res.status(400).json({ status: 'error', message: 'fields are required' })
        }

        const result = await Services.create({
            name,
            user_id: users
        })
        res.status(200).json({
            status: 'success',
            result
        })
    } catch (error) {
        return res.status(400).json({
            status: 'error',
            message: error.message
        })
    }

}
exports.AllLeads = async (req, res) => {
    try {
        const result = await Services.findAll()
        if (result.length === '0') {
            return res.status(400).json({
                status: 'error',
                message: 'No Service Leads found'
            })
        }
        res.status(200).json({
            status: 'success',
            result
        })
    } catch (error) {
        return res.status(400).json({
            status: 'error',
            message: error.message
        })
    }
}
exports.DeleteLeads = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await Services.destroy({ where: {id }})
        if (!result) {
            res.status(400).json({
                status: 'error',
                error: 'Data cannot be deleted'
            })
        }       
        console.log(result)
        res.status(204).json({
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
exports.UpdateLeads = async (req, res) => {
    try {
        const { id } = req.params;
        const { name } = req.body
        const [updated] = await Services.update(
            { name },
            { where: { id } }
        )
        if (!updated) {
            return res.status(404).json({
                status: 'error',
                message: ' Lead not found'
            })
        }
        const UpdateLeads = await Services.findByPk(id)
        res.status(200).json({
            status: 'success',
            UpdateLeads

        })

    } catch (error) {
        res.status(400).json({
            status: 'error',
            message: error.message
        })
    }
}
exports.EditLeads = async (req, res) => {
    try {
        const { id } = req.params

        if (!req.body) {
            return res.status(400).json({
                status: 'error',
                error: 'data is requried'
            })
        }
        const { name } = req.body
        const [updated] = await Services.update(
            { name },
            { where: { id } }
        )
        if (!updated) {
            return res.status(400).json({
                status: 'error',
                message: "can't update the data"
            })
        }
        const UpdateLeads = await Services.findByPk(id)
        res.status(200).json({
            status: 'success',
            UpdateLeads

        })
    } catch (error) {
        res.status(400).json({
            status: 'error',
            message: error.message
        })
    }
}