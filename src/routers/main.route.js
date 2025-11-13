const { Router } = require('express');
const authRouter = require('./auth.route');
const todoRouter = require('./todo.route');
const checkTokenGuard = require('../middlewares/check.token.guard');
const mainRouter = Router();

mainRouter.use('/auth', authRouter);
mainRouter.use(checkTokenGuard);
mainRouter.use('/todos', todoRouter);

module.exports = mainRouter;