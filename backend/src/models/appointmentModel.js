/*
● userId
● date
● reason
● status
*/

import { Schema, model } from "mongoose";

const appointmentSchema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: "userModel"
    },
    date: {type: Date},
    reason: {type: String},
    status: {type: String}
})

export default model("appointmentModel", appointmentSchema)