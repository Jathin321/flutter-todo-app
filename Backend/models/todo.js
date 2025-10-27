const db = require('../db');
const mongoose = require('mongoose');
const UserModel = require('./user');
const { Schema } = mongoose;

const todoSchema = new Schema({
  title: { type: String, required: true },
  description: { type: String },
  userId: { type: Schema.Types.ObjectId, ref: UserModel.modelName, required: true },
});

const Todo = db.model('Todo', todoSchema);
module.exports = Todo;