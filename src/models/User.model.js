const { Schema, model } = require('mongoose');

const userSchema = new Schema({
    username: {
        type: String,
        required: [true, 'Username is required'],
        unique: [true, 'Username is unique'],
        trim: true,
        toLowerCase: true
    },

    first_name: {
        type: String,
        required: [true, 'first name is required'],
        trim: true
    },

    last_name: {
        type: String,
        required: [true, 'last name is required'],
        trim: true
    },

    role: {
        type: String,
        trim: true,
        default: 'user',
        enum: {
            values: ['user', 'admin'],
            message: '{VALUE}, is invalid'
        }
    },

    email: {
        type: String,
        trim: true,
        unique: true, 
        required: [true, 'Email is required']
    },

    password: {
        type: String,
        trim: true,
        required: [true, 'password is required']
    },

    otp: {
        type: String,
    },

    isVerified: {
        type: Boolean,
        default: false
    },

    otpTime: {
        type: Number,
        required: [true, 'Otp time is required']
    },

    refreshTokens: [
        {
            token:{type: String, trim: true, required: true},
            role: {
                type: String,
                trim: true,
                default: 'user',
                enum: {
                    values: ['user', 'admin'],
                    message: '{VALUE} is invalid'
                }
            },

            userAgent: {type: String},
            createdAt: {type: Date, default: Date.now}
        }
    ]
}, {
    versionKey: false,
    timestamps: true
});

module.exports = model('users', userSchema);