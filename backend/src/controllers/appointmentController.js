import appointmentModel from "../models/appointmentModel.js";

const appointmentController = {}

appointmentController.getAppointments = async (req, res) => {
    try {
        const appointments = await appointmentModel.find()
            .populate("userId", "name email")

        res.status(200).json({message: "Appointments selected", data: appointments})
    } catch (error) {
        console.log("error: " + error)
        res.status(500).json({message: "Internal server error"})
    }
}

appointmentController.getAppointmentById = async (req, res) => {
    try {
        const appointment = await appointmentModel.findOne({_id: req.params.id})
            .populate("userId", "name email")
        if (!appointment) return res.status(400).json({message: "Appointment not found"})

        res.status(200).json({message: "Appointment selected", data: appointment})
    } catch (error) {
        console.log("error: " + error)
        res.status(500).json({message: "Internal server error"})
    }
}

appointmentController.insertAppointment = async (req, res) => {
    try {
        const {userId, date, reason, status} = req.body

        const NewAppointment = new appointmentModel({userId, date, reason, status})
        await NewAppointment.save()

        res.status(200).json({message: "Appointment inserted", data: NewAppointment})

    } catch (error) {
        console.log("error: " + error)
        res.status(500).json({message: "Internal server error"})
    }
}

appointmentController.updateAppointment = async (req, res) => {
    try {
        const { userId, date, reason, status } = req.body

        const updatedAppointment = await appointmentModel.findByIdAndUpdate(
            req.params.id, 
            { userId, date, reason, status }, 
            {returnDocument: "after"}
        )

        res.status(200).json({ message: "Appointment updated", data: updatedAppointment })
    } catch (error) {
        console.log("error: " + error)
        res.status(500).json({message: "Internal server error"})
    }
}

appointmentController.deleteAppointment = async (req, res) => {
    try {
        const deletedAppointment = await appointmentModel.findByIdAndDelete(req.params.id)
        return res.status(200).json({message: "Appointment deleted", data: deletedAppointment})
    } catch (error) {
        console.log("error: " + error)
        res.status(500).json({message: "Internal server error"})
    }
}

export default appointmentController