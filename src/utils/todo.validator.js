const Joi = require('joi');

const createTodoSchema = Joi.object({
    title: Joi.string().min(3).max(100).required().messages({
        'string.empty': 'Title is required',
        'string.min': 'Title must be at least 3 characters long',
        'string.max': 'Title must be shorter than 100 characters'
    })
});

const updateTodoSchema = Joi.object({
    title: Joi.string().min(3).max(100).optional().messages({
        'string.min': 'Title must be at least 3 characters long'
    }),
    complated: Joi.boolean().optional().messages({
        'boolean.base': 'Complated must be true or false'
    })
}).or('title', 'complated');

module.exports = {
    createTodoSchema,
    updateTodoSchema
};
