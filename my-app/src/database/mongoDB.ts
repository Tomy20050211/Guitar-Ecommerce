import mongoose from "mongoose";

const mongoUri = process.env.MONGODB_URI!

if(!mongoUri){
    throw new Error("Declara las variables de entorno")
}

export const connectDB = async () => {
    // Evita reconexiones si ya existe una conexión
    if (mongoose.connection.readyState === 1) return;

    try {
        await mongoose.connect(mongoUri)
        console.log("Base de datos conectada 🗣️")
    } catch (error) {
        console.error("Algo falla con la base de datos", error)
        throw error
    }
}
