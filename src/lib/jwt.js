const jwt = require('jsonwebtoken');

module.exports = {
    createAcsessToken(payload) {
        return jwt.sign(payload, process.env.JWT_SECRET_KEY_ACCESS_TOKEN, {
            expiresIn: '2m'
        });
    },

    createRefreshToken(payload) {
        return jwt.sign(payload, process.env.JWT_SECRET_KEY_REFRESH_TOKEN, { expiresIn: '30d' });
    },

    parseRefreshToken(token) {
        return jwt.verify(token, process.env.JWT_SECRET_KEY_REFRESH_TOKEN)
    },

    parseToken(token) {
        return jwt.verify(token, process.env.JWT_SECRET_KEY_ACCESS_TOKEN);
    }
}