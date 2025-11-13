const { globalError, ClientError } = require("shokhijakhon-error-handler");
const jwt = require("../lib/jwt");
const userModel = require("../models/user.model");

module.exports = async (req, res, next) => {
    try {
        const accessToken = req.headers.token;
        if (!accessToken) throw new ClientError('access token not found ', 401);
        const parseAccessToken = jwt.parseToken(accessToken);

        if (req.headers['user-agent'] !== parseAccessToken.userAgent) throw new ClientError('Invalid access tokenn', 401);
        const findUser = await userModel.findById(parseAccessToken.user_id);
        if (!findUser) throw new ClientError('Invalid access token', 401);
        req.user = parseAccessToken;
        return next();
    } catch (error) {
        if (error.name == 'TokenExpiredError') {
            return res.status(401).json({
                code: 'TOKEN_EXPIRED',
                message: 'Access token expired'
            })
        };

        return globalError(error, res)
    }
}