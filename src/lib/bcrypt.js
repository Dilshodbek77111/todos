const bcrypt = require('bcrypt')

module.exports = {
    async hashPassword(password) {
        return await bcrypt.hash(password, 10);
    },

    async comparePassword(password, hashPassword) {
        try {
            return await bcrypt.compare(password, hashPassword);
        } catch (error) {
            return error;
        };
    }
}