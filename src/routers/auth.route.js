const { Router } = require('express');
const authController = require('../controllers/auth.controller');
const validate = require('../middlewares/validate.middleware.js');
const { registerSchema, loginSchema, verifySchema, resendOtpSchema, forgetPasswordSchema, resendPasswordSchema } = require('../utils/auth.validator');
const authRouter = Router();

authRouter.post('/register', validate(registerSchema), authController.REGISTER);
authRouter.post('/login', validate(loginSchema), authController.LOGIN);
authRouter.post('/forget/password', validate(forgetPasswordSchema), authController.FORGET_PASSWORD)
authRouter.post('/resend/password', validate(resendPasswordSchema), authController.RESEND_PASSWORD)
authRouter.post('/verify/otp', validate(verifySchema), authController.VERIFY);
authRouter.post('/resend/otp', validate(resendOtpSchema), authController.RESEND_OTP);
authRouter.post('/refresh', authController.REFRESH);

module.exports = authRouter;