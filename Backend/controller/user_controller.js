const userService = require("../services/user_service");

exports.register = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        // console.log("Received registration request for email:", email);
        const user = await userService.registerUser(email, password);
        res.json({ success: true, message: "User registered successfully" });
    } catch (error) {
        console.error("Error in user registration controller:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};

exports.login = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        const user = await userService.checkUser(email);
        if(!user){
            throw new Error("User not found"); 
        }

        const isMatch = await user.comparePassword(password);
        if(!isMatch){
            throw new Error("Invalid password");
        }
        
        let tokenData = {_id: user._id, email: user.email};

        const token = await userService.generateAuthToken(tokenData,"secretKey", "1h");
        res.status(200).json({ success: true, token: token });
    } catch (error) {
        console.error("Error in user registration controller:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};