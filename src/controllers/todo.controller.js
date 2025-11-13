const { globalError, ClientError } = require("shokhijakhon-error-handler");
const todoModel = require("../models/todo.model");

module.exports = {
    async CREATE(req, res) {
        try {
            let { user_id } = req.user;
            let data = req.body;
            let todo = await todoModel.create({ title: data.title, user_id });
            return res.status(201).json({ message: 'Todo created successfully', todoId: todo._id, status: 201 });
        } catch (error) {
            console.log(error);

            return globalError(error, res)
        }
    },


    async GET_ALL(req, res) {
        try {
            let { user_id } = req.user;
            let findTodo = await todoModel.find({ user_id: user_id });
            if (!findTodo) throw new ClientError('Todos not found', 404);
            res.json({ message: 'fetch todos successfully', todos: findTodo, status: 200 })
        } catch (error) {
            return globalError(error, res)
        }
    },

    async DELETE(req, res) {
        try {
            const { id } = req.params;
            const { user_id } = req.user;

            const findTodo = await todoModel.findById(id);
            if (!findTodo) throw new ClientError('Todo not found', 404);

            if (findTodo.user_id.toString() !== user_id.toString()) {
                throw new ClientError("You don't have permission to delete this todo", 403);
            }

            await todoModel.findByIdAndDelete(id);

            return res.json({
                message: 'Todo deleted successfully',
                todo_id: id,
                status: 200
            });

        } catch (error) {
            return globalError(error, res);
        }
    },

    async UPDATE(req, res) {
        try {
            const { id } = req.params;
            const { user_id } = req.user;
            const data = req.body;  

            const findTodo = await todoModel.findById(id);
            if (!findTodo) throw new ClientError('Todo not found', 404);

            if (findTodo.user_id.toString() !== user_id.toString()) {
                throw new ClientError("You don't have permission to update this todo", 403);
            }

            findTodo.title = data.title || findTodo.title;
            findTodo.complated = data.complated || findTodo.complated;
            await findTodo.save();

            return res.json({
                message: 'Todo updated successfully',
                todo: findTodo,
                status: 200
            });

        } catch (error) {
            return globalError(error, res);
        }
    }

}