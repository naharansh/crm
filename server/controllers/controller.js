const bycrypt = require('bcrypt')
const json = require('jsonwebtoken')
const User = require('../schema/users.js')
const SignToken = (password, role) => {
    return json.sign({password:password, role: role }, process.env.SCREAT_KEY)
}
exports.CreateUser = async (req, res) => {
    try {
        console.log(req.body)
        const { name, password, role, email } = req.body
        const genSalt = await bycrypt.genSalt(12)
        console.log(genSalt)
        const hashedPassword = await bycrypt.hash(password, genSalt)
        console.log(hashedPassword)
        const result = await User.create({
            name,
            password: hashedPassword,
            role,
            email
        })
        const token = SignToken(password,role)
        console.log(token)
        res.status(201).json({
            status: 'success',
            token,
            result
        })
    } catch (error) {
        res.status(400).json({
            status: 'error',
            error:error.message
        })
    }
}
exports.LoginUser=async (req,res) => {
    try {
        const {email,password}=req.body
        if (!email || !password) {
                return res.status(400).json({
                    status:'error',
                    message:"all fields are required"
                })        
        }
        let result=await User.findOne({
            where:{email:email}
        })
        result=result.toJSON()
        if (!result) {
                return res.status(400).json({
                    status:'error',
                    message:'user does not found'
                })            
        }
        const comparePassword=await bycrypt.compare(password,result.password)
        console.log(comparePassword )
        console.log(result)    
        if (!comparePassword) {
                return res.status(400).json({
                    status:'error',
                    message:'password does not matched'
                })        
        }
        const token=SignToken(result.id,result.role)
        console.log(token)
            res.cookie('token', token, { httpOnly: false, secure: false });
        res.json({
            status: 'success',
            result
        })
    } catch (error) {
        res.status(400).json({
            status:'error',
            message:error.message
        })    
    } 
}
exports.ResetPasword=async (req,res) => {
        try {
            const {email,updatedPassword}=req.body
            if (!email) {
                return res.status(400).json({
                    status:'error',
                    message:'email not found'
                })           
            }
            const result=await User.findOne({where:{email:email}})
            if(!result)
            {
                return res.status(400).json({
                    status:'error',
                    message:'email not found'
                })
            }
            result.password=await bycrypt.hash(updatedPassword,12)
            await result.save()
            res.status(200).json({
                status:'success',
                message:'password is updated successfully'
            })
        } catch (error) {
            res.status(400).json({
                status:'error',
                message:error.message
            }) 
        }
}
// exports.ForgetPassword = async (req, res) => {
//     try {
//         console.log("Dfs")
//         const { email } = req.body
//         if (!email) {
//             return res.status(500).json({
//                 status: 'error',
//                 message: 'email is empty'
//             })
//         }
//         const result = await User.findOne({ where: { email } })
//         if (!result) {
//             return res.status(500).json({
//                 status: 'error',
//                 message: 'user is not found'
//             })
//         }
//         const resetToken = crypto.randomBytes(32).toString('hex')
//         const hashedToken = crypto.createHash('sha256').update(resetToken).digest('hex')
//         result.resetPasswordToken = hashedToken;
//         result.resetPasswordExpires = Date.now() + 3600000; // 1 hour
//         await result.save();
//         const resetUrl = `https://yourfrontend.com/reset-password?token=${resetToken}&email=${email}`;
//         const transporter = nodemailer.createTransport({
//             host: 'smtp.mailtrap.io',
//             port: 587,
//             auth: { user: process.env.EMAIL_USERNAME, pass: process.env.EMAIL_PASSWORD }
//         });

//         await transporter.sendMail({
//             from: '"E-Commerce" <no-reply@example.com>',
//             to: email,
//             subject: 'Reset Your Password',
//             text: `Reset your password: ${resetUrl}`
//         });

//         res.json({ status: 'success', message: 'Password reset email sent' });
//     } catch (error) {
//         res.status(500).json({ status: 'error', message: 'Something went wrong' });
//     }
// }
// exports.ResetPassword = async (req, res) => {
//     try {

//         const { email, token, newPassword } = req.body;
//         if (!email || !token || !newPassword) {
//             return res.status(400).json({ status: 'error', message: 'All fields are required' });
//         }

//         const hashedToken = crypto.createHash('sha256').update(token).digest('hex');

//         const user = await User.findOne({
//             where: {
//                 email,
//                 resetPasswordToken: hashedToken,
//                 resetPasswordExpires: { [Op.gt]: Date.now() } // token not expired
//             }
//         });

//         if (!user) return res.status(400).json({ status: 'error', message: 'Invalid or expired token' });

//         // Update password
//         user.password = await bcrypt.hash(newPassword, 12);
//         user.resetPasswordToken = null;
//         user.resetPasswordExpires = null;
//         await user.save();

//         res.json({ status: 'success', message: 'Password reset successfully' });
    
//     }
//     catch(error)
//     {
//         res.status(500).json({

//             status:'error',
//             message:'some error has been occured'
//         })
//     }
// }
