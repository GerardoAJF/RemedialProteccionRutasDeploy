import jsonwebtoken from "jsonwebtoken"
import { config } from "../../config.js"

export const authMiddleware = (allowedTypes = []) => {
    return (req, res, next) => {
        try {
            const {LoginCookie} = req.cookies

            if (!LoginCookie) return res.status(400).json({message: "No cookie found"})

            const {type} = jsonwebtoken.verify(LoginCookie, config.json.secret)
            if (!allowedTypes.includes(type)) return res.status(400).json({message: "Access denied"})

            next()
        } catch (error) {
            console.log("error: " + error)
            res.status(500).json({message: "Internal server error"})
        }
    }
}

export default authMiddleware