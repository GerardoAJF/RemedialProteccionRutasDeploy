import express from "express"
import appointmentController from "../controllers/appointmentController.js"
import authMiddleware from "../middlewares/authMiddleware.js"

const Router = express.Router()

Router.route("/")
.get(appointmentController.getAppointments)
.post(authMiddleware(["client"]), appointmentController.insertAppointment)

Router.route("/:id")
.get(appointmentController.getAppointmentById)
.put(appointmentController.updateAppointment)
.delete(authMiddleware(["admin"]), appointmentController.deleteAppointment)

export default Router