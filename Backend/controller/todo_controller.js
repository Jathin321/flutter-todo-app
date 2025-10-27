const todoService = require("../services/todo_service");

exports.createTodo = async (req, res, next) => {
    try {
        const { title, description, userId } = req.body;
        const newTodo = await todoService.createTodo(title, description, userId);
        res.json({ success: true, data: newTodo });
    } catch (error) {
        next(error);
    }
};

exports.getUserTodoList = async (req, res, next) => {
    try {
        const { userId } = req.body;
        // console.log("Fetching todo list for userId:", userId);
        const todos = await todoService.getUserTodoList(userId);
        res.json({ success: true, data: todos });
    } catch (error) {
        next(error);
    }
};

exports.deleteTodo = async (req, res, next) => {
    try {
        const { todoId } = req.body;
        await todoService.deleteTodoById(todoId);
        res.json({ success: true, message: "Todo deleted successfully" });
    } catch (error) {
        next(error);
    }
};  
