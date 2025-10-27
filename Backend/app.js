const express = require('express');
const bodyParser = require('body-parser');
const UserRouter = require('./router/user_router');
const todoRouter = require('./router/todo_router');
const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use('/', UserRouter);
app.use('/', todoRouter);

module.exports = app;
