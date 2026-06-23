/*
● name
● email
● password
● phone
● type
● isVerified
● loginAttempts
● timeOut
*/

import {Schema, model} from "mongoose"

const userSchema = new Schema({
    name: {type: String},
    email: {type: String},
    password: {type: String},
    phone: {type: String},
    type: {type: String},
    isVerified: {type: Boolean},
    loginAttempts: {type: Number},
    timeOut: {type: Date}
}, {timestamps: true})

export default model("userModel", userSchema)
