import mongoose from "mongoose";
import { config } from "./config.js";

mongoose.connect(config.database)
const connection = mongoose.connection

connection.once("open", () => console.log("DB Connected"))
connection.once("disconnected", () => console.log("DB Disconnected"))
connection.once("error", (error) => console.log("Error: " + error))
