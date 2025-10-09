const { Op } = require("sequelize");
const Companies = require("../schema/companies");
const Leads = require("../schema/leads");
const Users = require("../schema/users");

exports.CreateLeads = async (req, res) => {
    try {
        if (!req.body) {
            return res.status(400).json({
                status: 'error',
                message: 'fields are required'
            })
        }
        const { client_name, mobile, email, from_city, to_city, price, date_of_Delevery, service_type, status, notes, company_id, user_id } = req.body;
        const result = await Leads.create({ client_name, mobile, email, from_city, to_city, price, date_of_Delevery, service_type, status, notes, user_id, company_id })
        res.status(200).json({
            status: 'success',
            result
        })
    } catch (error) {
        console.log(error)
        res.status(400).json({
            status: 'error',
            message: error.message
        })
    }
}
exports.GetLeads = async (req, res) => {
    try {
        const result = await Leads.findAll()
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
exports.UpdateLeads = async (req, res) => {
    try {
        const { ids } = req.params;
        if (!req.body) {
            return res.status(400).json({
                status: 'error',
                message: 'body is required'
            })
        }
        const result = await Leads.update(req.body, { where: { id: ids } })
        if (!result) {
            return res.status(400).json({
                status: 'error',
                message: 'data cannot be updated'
            })
        }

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
exports.DeleteLeads = async (req, res) => {
    try {
        const { ids } = req.params
        const result = Leads.destroy({ where: { id: ids } })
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
exports.Filters = async (req, res) => {
    try {
        const { status, date_of_Delevery, service_type } = req.query
        const where = {}
        if (status) {
            where.status = status
        }
        if (service_type) {
            where.service_type = service_type
        }
        if (date_of_Delevery) {
            where.date_of_Delevery = date_of_Delevery
        }
        const result = await Leads.findAll({
            where,
            include: [
                {
                    model: Users,
                    as: 'uid'
                },
                {
                    model: Companies,
                    as: 'cid'
                }
            ]
        })
        console.log(result)
        res.status(200).json({
            status: 'success',
            result
        })
    } catch (error) {
        res.status(200).json({
            status: 'error',
            message: error.message
        })
    }
}
exports.LeadsHistory = async (req, res) => {
    try {
        const result = await Leads.findAll({
            where: {
                status: {
                    [Op.or]: ['Win', 'Cancel']
                }
            },
        });
        if (result.length === 0) {
            return res.status(400).json({
                status: 'error',
                message: 'No records for the Lead History'
            })
        }
        res.status(200).json({
            status: 'success',
            result
        })
        console.log(result)
    } catch (error) {
        res.status(400).json({
            status: 'success',
           err:error.message
        })
    }
}