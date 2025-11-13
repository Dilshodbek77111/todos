const { globalError, ClientError } = require("shokhijakhon-error-handler");
const bcrypt = require("../lib/bcrypt");
const otpGeneret = require("../utils/otpGeneret");
const emailService = require("../lib/mail.service");
const userModel = require("../models/user.model");
const jwt = require("../lib/jwt");


module.exports = {
    async REGISTER(req, res) {
        try {
            let data = req.body;
            let newPassword = await bcrypt.hashPassword(data.password);
            let { otp, otpTime } = otpGeneret();
            data = { ...data, password: newPassword, otp, otpTime };
            await emailService(otp, data.email);
            await userModel.create(data);
            return res.status(201).json({ message: "User register succesfully", status: 201 });
        } catch (error) {
            return globalError(error, res)
        }
    },

    async VERIFY(req, res) {
        try {
            let { email, otp } = req.body;
            let findUser = await userModel.findOne({ email });
            if (!findUser) throw new ClientError('User not found', 404);
            const currentTime = Date.now();
            if (findUser.otp !== otp) throw new ClientError('OTP invalid', 400);
            if (findUser.otpTime < currentTime) {
                await userModel.findOneAndUpdate({ email }, { otp: null });
                throw new ClientError('OTP expired', 400);
            };

            await userModel.findOneAndUpdate({ email }, { otp: null, isVerified: true });
            return res.json({ messagge: 'OTP successfully verified !', status: 200 })
        } catch (error) {
            return globalError(error, res)
        }
    },

    async RESEND_OTP(req, res) {
        try {
            let { email } = req.body;
            let findUser = await userModel.findOne({ email });
            if (!findUser) throw new ClientError('User not found', 404);
            let { otp, otpTime } = otpGeneret();
            await userModel.findOneAndUpdate({ email }, { otp, otpTime });
            await emailService(otp, email);
            return res.json({ message: 'OTP successfully resend', status: 200 });
        } catch (error) {
            return globalError(error, res)
        }
    },

    async LOGIN(req, res) {
        try {
            let data = req.body;
            let findUser = await userModel.findOne({ email: data.email });
            if (!findUser) throw new ClientError('User not found', 404);
            if (findUser.isVerified === false) throw new ClientError('User not verifyed', 400);;
            let matchPassword = await bcrypt.comparePassword(data.password, findUser.password);
            if (!matchPassword) throw new ClientError('User not foundd', 404);
            const accessToken = jwt.createAcsessToken({ user_id: findUser._id, userAgent: req.headers["user-agent"], role: findUser.role });
            const refreshToken = jwt.createRefreshToken({ user_id: findUser._id, userAgent: req.headers["user-agent"], role: findUser.role });
            findUser.refreshTokens.push({ token: refreshToken, role: findUser.role, userAgent: req.headers["user-agent"] });

            await findUser.save();

            res.cookie('refreshToken', refreshToken, {
                httpOnly: true,
                maxAge: 30 * 24 * 60 * 60 * 1000
            })

            return res.json({ message: 'User successfully login', accessToken, status: 200 });
        } catch (error) {
            return globalError(error, res)
        }
    },

    async REFRESH(req, res) {
        try {
            let refreshToken = req.cookies.refreshToken;
            if (!refreshToken) throw new ClientError('Refresh token not found', 401);
            let parseToken = jwt.parseRefreshToken(refreshToken);
            if (req.headers['user-agent'] !== parseToken.userAgent) throw new ClientError('invalid token', 401);
            let findUser = await userModel.findById(parseToken.user_id);
            if (!findUser) throw new ClientError('Invalid token', 401);
            let payload = { user_id: findUser._id, userAgent: req.headers['user-agent'], role: findUser.role };
            let accessToken = jwt.createAcsessToken(payload);
            return res.json({ message: 'AccessToken successfully generated', accessToken, status: 200 })
        } catch (error) {
            return globalError(error, res);
        }
    },

    async FORGET_PASSWORD(req, res) {
        try {
            let { email } = req.body;
            let findUser = await userModel.findOne({ email: email });
            if (!findUser) throw new ClientError('User not found', 404);
            let { otp, otpTime } = otpGeneret();
            await emailService(otp, email);
            findUser.otp = otp;
            findUser.otpTime = otpTime;
            await findUser.save();
            return res.json({ message: 'User password yangilash uchun emailga tastiqlash codi yuborildi', status: 200 });
        } catch (error) {
            return globalError(error, res)
        }
    },

    async RESEND_PASSWORD(req, res) {
        try {
            let { email, newPassword, otp } = req.body;
            let findUser = await userModel.findOne({ email: email });
            if (!findUser) throw new ClientError('User not found', 404);
            if (findUser.otp !== otp) throw new ClientError('Invalid OTP', 400);
            let currentTime = Date.now();
            if (findUser.otpTime < currentTime) {
                await userModel.findOneAndUpdate({ email: email }, { otp: null });
                throw new ClientError('OTP expired', 400)
            };
            
            const password = await bcrypt.hashPassword(newPassword);
            await userModel.findOneAndUpdate({ email }, { password, otp: null });

            return res.json({
                message: "Password successfully reset!",
                status: 200
            });
        } catch (error) {
            return globalError(error, res)
        }
    }
} 