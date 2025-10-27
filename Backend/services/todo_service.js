const Todo = require('../models/todo');

class todoService {
    static async createTodo(title, description, userId) {
        try {
            const createTodo = new Todo({ title, description, userId });
            return await createTodo.save();
        }
        catch (error) {
            console.error("Error creating todo:", error);
            throw error;
        }
    }

    static async getUserTodoList(userId) {
        try {
            return await Todo.find({ userId });
        } catch (error) {
            console.error("Error fetching user todo list:", error);
            throw error;
        }
    }
}

module.exports = todoService;