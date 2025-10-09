
const status = require("../schema/status_type");

exports.CreateStatus = async (req, res) => {
    try {
        const users = req.user.id
        if (!req.body) {
            return res.status(400).json({
                status: 'error',
                message: 'data is required'
            })
        }
        const { name } = req.body;
        const result = await status.create({
            name,
            user_id: users
        })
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
exports.GetAllStatus = async (req, res) => {
    try {
        const result = await status.findAll()
        if (result.length === 0) {
            return res.status(400).json({
                status: 'error',
                message: 'result is not found'
            })
        }
        res.status(200).json({
            status: 'success',
            result
        })
    } catch (error) {

    }
}
exports.UpdateStatus = async (req, res) => {
    try {
        const { id } = req.params
        const { name } = req.body
        const [update] = await status.update(
            { name }, { where: { id } }
        )
        if (!update) {
            return res.status(404).json({
                status: 'error',
                message: ' Status not found'
            })
        }
        console.log(update)
        const updatedStatus = await status.findByPk(id)
        res.status(200).json({
            status: 'success',
            updatedStatus
        })

    } catch (error) {
        res.status(404).json({
            status: 'error',
            message: error.message
        })
    }
}
exports.DeleteStatus = async (req, res) => {
    try {
        console.log("dkdf   ")
        const { id } = req.params
        const deleted = await status.destroy({ where: {id} })
        if (!deleted) {
            return res.status(400).json({
                status: 'error',
                message: 'can"T delete the status'
            })
        }
        res.status(200).json({
            status:'success',
            deleted
        })

    } catch (error) {
        return res.status(400).json({
            status: 'error',
            message: error.message
        })
    }
}