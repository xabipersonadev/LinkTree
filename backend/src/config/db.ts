import mongoose from 'mongoose'
import User, {IUser} from '../models/User'

export const connectDB = async () : Promise<void> => {
    const url = process.env.MONGO_URI;
    if (!url) {
        throw new Error('La variable MONGO_URI no está definida');
    }

    try {
        const conn = await mongoose.connect(url) 
        const url2 = `${conn.connection.host}:${conn.connection.port}`
        console.log(`MongoDB Connected: ${url2}`)
    } catch (error) {
        console.error('Error al conectar a MongoDB:', error)
        throw error
    }   
}
