const router = require("express").Router();
const todoController = require("../controller/todo_controller");

router.post("/createtodo", todoController.createTodo);
router.post("/getusertodolist", todoController.getUserTodoList);
router.post("/deletetodo", todoController.deleteTodo);

module.exports = router;
