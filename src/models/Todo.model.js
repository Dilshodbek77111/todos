const { Schema, model, default: mongoose } = require('mongoose');

const todoSchema = new Schema({
    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'users'
    },
    title: {
        type: String,
        required: true,
        trim: true
    },

    complated: {
        type: Boolean,
        default: false
    }
}, {
    versionKey: false,
    timestamps: true
});

module.exports = model('todos', todoSchema);