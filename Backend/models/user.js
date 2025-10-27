const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const db = require("../db");

const { Schema } = mongoose;

const userSchema = new Schema({
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
});

userSchema.pre("save", async function (){
  try{
    var user = this;
    const salt = await(bcrypt.genSalt(10));
    const hashpass = await(bcrypt.hash(user.password, salt));

    user.password = hashpass;
  }
  catch(err){
    console.error("Error in hashing password:", err);
  }
});

userSchema.methods.comparePassword = async function (userPassword) {
  try {
    return await bcrypt.compare(userPassword, this.password);
  } catch (err) {
    console.error("Error in comparing password:", err);
    throw err;
  }
}

const User = db.model("User", userSchema);

module.exports = User;
