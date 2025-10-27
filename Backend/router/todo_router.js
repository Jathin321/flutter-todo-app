const router = require("express").Router();
const todoController = require("../controller/todo_controller");

router.post("/createtodo", todoController.createTodo);
router.post("/getusertodolist", todoController.getUserTodoList);

module.exports = router;
