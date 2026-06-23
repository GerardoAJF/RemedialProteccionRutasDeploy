import express from "express"
import loginUserController from "../controllers/loginUserController.js";

const router = express.Router()

router.route("/login")
.post(loginUserController.login)

router.route("/logout")
.post(loginUserController.logout)

export default router