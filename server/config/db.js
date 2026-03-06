import mongoose from "mongoose";
import dotenv from "dotenv"
dotenv.config();

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.URI)
        console.log('DB Connected Successfully!')
    } catch (error) {
        console.log('Error connecting to database:', error.message);
    }
}

export default connectDB;