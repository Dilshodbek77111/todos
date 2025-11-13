const { Router } = require('express');
const todoController = require('../controllers/todo.controller');
const todoRouter = Router();
const validate = require('../middlewares/validate.middleware.js');
const { createTodoSchema, updateTodoSchema } = require('../utils/todo.validator');

todoRouter.post('/create', validate(createTodoSchema), todoController.CREATE);
todoRouter.get('/', todoController.GET_ALL);
todoRouter.delete('/delete/:id', todoController.DELETE);
todoRouter.put('/update/:id', validate(updateTodoSchema), todoController.UPDATE);

module.exports = todoRouter;