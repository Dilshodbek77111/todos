const { ClientError, globalError } = require("shokhijakhon-error-handler");

module.exports = (schema) => {
    return (req, res, next) => {
        try {
            const { error } = schema.validate(req.body, { abortEarly: false });
            if (error) {
                const message = error.details.map(err => err.message).join(', ');
                throw new ClientError(message, 400);
            }
            next();
        } catch (error) {
            return globalError(error, res)
        }
    };
};
