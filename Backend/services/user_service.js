const User = require("../models/user");
const jwt = require('jsonwebtoken');

class userService {
    static async registerUser(email, password) {
        try {
            const createUser = new User({ email, password });
            return await createUser.save();
        } catch (error) {
            console.error("Error registering user:", error);
            throw error;
        }
    }

    static async checkUser(email) {
        try{
            return await User.findOne({email});
        }
        catch(error){
            console.error("Error checking user:", error);
            throw error;
        }
    }

    static async generateAuthToken(tokenData, secretKey, jwt_expire) {
        try {
            const token = jwt.sign(tokenData, secretKey, { expiresIn: jwt_expire });
            return token;
        } catch (error) {
            console.error("Error generating auth token:", error);
            throw error;
        }
    }
}

module.exports = userService;