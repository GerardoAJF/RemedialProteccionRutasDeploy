import userModel from "../models/userModel.js";
import { config } from "../../config.js";

import bcrypt from "bcryptjs";
import jsonwebtoken from "jsonwebtoken"

const loginUserController = {}

loginUserController.login = async (req, res) => {
    try {
        const {email, password} = req.body;

        if (!email || !password) return res.status(400).json({message: "Email and password are required"})

        const user = await userModel.findOne({email})
        if (!user) return res.status(400).json({message: "Email isn't registered"})
        
        if (user?.timeOut > Date.now()) return res.status(400).json({message: "Your user is blocked"})

        if (! await bcrypt.compare(password, user.password)) {
        
            user.loginAttempts = (user.loginAttempts || 0) + 1
        
            if (user.loginAttempts >= 5) {
                user.timeOut = Date.now() + (5*60*1000)
            }
            await user.save()
            return res.status(400).json({message: "Password incorrect"})
        }

        user.loginAttempts = 0
        user.timeOut = null

        await user.save()

        const token = jsonwebtoken.sign(
            {id: user._id, email: email, type: user.type}, 
            config.json.secret,
            {expiresIn: "30d"}
        )

        res.cookie("LoginCookie", token, {maxAge: 30*24*60*60*1000})
        res.status(200).json({message: "Login successfully"})
    } catch (error) {
        console.log("error: " + error)
        res.status(500).json({message: "Internal server error"})
    }
}

loginUserController.logout = async (req, res) => {
    try {
        if (req.cookies.LoginCookie) {
            res.clearCookie("LoginCookie")
        }
        res.status(200).json({ message: "Logout successfully" })
    } catch (error) {
        console.log("error: " + error)
        res.status(500).json({message: "Internal server error"})
    }
}

export default loginUserController