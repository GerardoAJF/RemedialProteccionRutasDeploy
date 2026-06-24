import express from "express"
import cookieParser from "cookie-parser"

import loginUserRoute from "./src/routes/loginUserRoute.js"
import registerUserRoute from "./src/routes/registerUserRoute.js"
import appointmentRoute from "./src/routes/appointmentRoute.js"

const app = express()

app.use(express.json())
app.use(cookieParser())

app.use("/api/appointment", appointmentRoute)
app.use("/api/user", loginUserRoute, registerUserRoute)

export default app