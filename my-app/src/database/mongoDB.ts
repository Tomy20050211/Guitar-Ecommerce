import mongoose from "mongoose";

const mongoUri = process.env.MONGODB_URI!

if(!mongoUri){
    throw new Error("Declara las variables de entorno")
}

export const connectDB = async () => {
    try {
        await mongoose.connect(mongoUri)
        console.log("Base de datos conectada 🗣️")
    } catch (error) {
        console.error("Algo falla con la base de datos")
    }
}