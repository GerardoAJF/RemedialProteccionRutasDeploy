import express from "express"
import registerUserController from "../controllers/registerUserController.js"

const router = express.Router()

router.route("/register/client")
.post(registerUserController.registerClient)
router.route("/register/admin")
.post(registerUserController.registerAdmin)

router.route("/register/verify")
.post(registerUserController.verifyEmail)

export default router