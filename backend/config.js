import dotenv from "dotenv"

dotenv.configDotenv()

export const config = {
    json: {
        secret: process.env.JWT_SECRET
    },
    email: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    },
    database: process.env.DB_URI
}