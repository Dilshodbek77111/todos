const Joi = require('joi');

const registerSchema = Joi.object({
    username: Joi.string().min(3).max(50).required().messages({
        'string.empty': 'Username is required',
        'string.min': 'Username must be at least 3 characters',
        'string.max': 'Username must be less than 50 characters'
    }),

    first_name: Joi.string().min(2).max(50).required().messages({
        'string.empty': 'First name is required'
    }),

    last_name: Joi.string().min(2).max(50).required().messages({
        'string.empty': 'Last name is required'
    }),

    email: Joi.string().email().required().messages({
        'string.empty': 'Email is required',
        'string.email': 'Email must be valid'
    }),

    password: Joi.string().min(6).max(30).required().messages({
        'string.empty': 'Password is required',
        'string.min': 'Password must be at least 6 characters long'
    })
});

const verifySchema = Joi.object({
    email: Joi.string().email().required().messages({
        'string.email': 'Email must be valid'
    }),
    otp: Joi.string().length(6).required().messages({
        'string.length': 'OTP must be 6 digits'
    })
});

const resendOtpSchema = Joi.object({
    email: Joi.string().email().required().messages({
        'string.email': 'Email must be valid'
    })
});

const forgetPasswordSchema = Joi.object({
    email: Joi.string().email().required().messages({
        'string.email': 'Email must be valid'
    })
});

const resendPasswordSchema = Joi.object({
    email: Joi.string().email().required().messages({
        'string.email': 'Email must be valid'
    }),

    otp: Joi.string().length(6).required().messages({
        'string.length': 'OTP must be 6 digits'
    }),

    newPassword: Joi.string().min(6).max(30).required().messages({
        'string.empty': 'Password is required',
        'string.min': 'Password must be at least 6 characters long'
    })
});


const loginSchema = Joi.object({
    email: Joi.string().email().required().messages({
        'string.email': 'Email must be valid'
    }),
    password: Joi.string().min(6).required().messages({
        'string.min': 'Password must be at least 6 characters long'
    })
});

module.exports = {
    registerSchema,
    verifySchema,
    resendOtpSchema,
    loginSchema,
    forgetPasswordSchema,
    resendPasswordSchema
};
