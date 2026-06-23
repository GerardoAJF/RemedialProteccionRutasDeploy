import mongoose from "mongoose";
import { config } from "./config.js";

const connection = mongoose.connect(config.database)