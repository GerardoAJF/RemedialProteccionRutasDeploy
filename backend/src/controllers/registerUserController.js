import nodemailer from "nodemailer"
import jsonwebtoken from "jsonwebtoken"
import crypto from "crypto"
import bcrypt from "bcryptjs"

import {config} from "../../config.js"
import userModel from "../models/userModel.js"

const registerUserController = {}

registerUserController.registerClient = async (req, res) => {
    try {
        const {name, email, password, phone} = req.body

        if (!email || ! password) return res.status(400).json({message: "Email and password are required"})

        if (await userModel.findOne({ email })) return res.status(400).json({ message: "Email already registered" })

        const hashedPassword = await bcrypt.hash(password, 10)

        const code = crypto.randomBytes(3).toString("hex")

        const token = jsonwebtoken.sign(
            {name, email, password: hashedPassword, phone, isVerified: false, type: "client", code},
            config.json.secret,
            {expiresIn: "15m"}
        )
        res.cookie("RegisterCookie", token)

        const transport = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: config.email.user,
                pass: config.email.pass
            }
        })

       await transport.sendMail({
            from: config.email.user,
            to: email,
            subject: "Código de verificación",            
            text: "Su código de verificación de correo electrónico: " + code
        }, (error) => {
            if (error) {
                console.log("error: " + error)
                return res.status(400).json({message: "Error sending email"})
            }
        })

        res.status(200).json({message: "Verification email sended"})

    } catch (error) {
        console.log("error: " + error)
        res.status(500).json({message: "Internal server error"})
    }
}


registerUserController.registerAdmin = async (req, res) => {
    try {
        const {name, email, password, phone} = req.body

        if (!email || ! password) return res.status(400).json({message: "Email and password are required"})

        if (await userModel.findOne({email})) return res.status(400).json({message: "Email already registered"})

        const hashedPassword = await bcrypt.hash(password, 10)

        const code = crypto.randomBytes(3).toString("hex")

        const token = jsonwebtoken.sign(
            {name, email, password: hashedPassword, phone, isVerified: false, type: "admin", code},
            config.json.secret,
            {expiresIn: "15m"}
        )
        res.cookie("RegisterCookie", token)

        const transport = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: config.email.user,
                pass: config.email.pass
            }
        })

        transport.sendMail({
            from: config.email.user,
            to: email,
            subject: "Código de verificación",            
            text: "Su código de verificación de correo electrónico: " + code
        }, (error) => {
            if (error) {
                res.status(400).json({message: "Error sending email"})
                console.log("error: " + error)
            }
        })

        res.status(200).json({message: "Verification email sended"})

    } catch (error) {
        console.log("error: " + error)
        res.status(500).json({message: "Internal server error"})
    }
}

registerUserController.verifyEmail = async (req, res) => {
    try {
        const {clientCode} = req.body;

        const token = req.cookies.RegisterCookie;
        if (!token) return res.status({message: "A token is required"})

        const  {name, email, password, phone, type, code} = jsonwebtoken.verify(token, config.json.secret)

        if (clientCode !== code) return res.status(400).json({message: "Invalid code"})

        const newUser = new userModel({
            name, email, password, phone, type, isVerified: true
        })
        await newUser.save()

        res.clearCookie("RegisterCookie")
        res.status(200).json({message: "User inserted sucessfully"})
    } catch (error) {
        console.log("error: " + error)
        res.status(500).json({message: "Internal server error"})
    }
}

export default registerUserController;