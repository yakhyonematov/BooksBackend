const transporter = require('../config/mail')
require("dotenv").config();
 const storeOTP = {}

exports.sendOTP = async (req, res) => {
    try {
        const { email } = req.body

        if(!email) {
            res.status(400).json({ 
                message: 'Email required'
            })
        }

        const otp = Math.floor(Math.random() * 900000 + 10000)

        storeOTP[email] = otp

        await transporter.sendMail({
            form: process.env.EMAIL,
            to: email, 
            subject: 'Birinchi otp orqali mail yuborish',
            text: `Sening OTP: ${otp}`
        })

        res.status(200).json({ message: 'OTP sent successfully!'})

    } catch (error) {
        res.status(500).json({ message: error.message})
    }
}




exports.verifyOTP = async (req, res) => {
    try {
        const { email, otp } = req.body

        if(!email || !otp) {
            res.status(400).json({ message: 'All fields are required' })
        }

        if(storeOTP[email] == otp) { 
            delete storeOTP[email]

            return res
              .status(200)
              .json({
                message: `Tabriklaymiz! OTP muvaffaqiyatli taasdiqlandi!`,
              });
        }
    } catch (error) {
        res
          .status(400)
          .json({ message: `Xatolik verifyOTP da: ${error.message}` });
    }
}