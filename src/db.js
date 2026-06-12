import mongoose from "mongoose";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

// Configuración robusta de ruta absoluta para dotenv
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, "../.env") });

let isConnected = false;

export const connectDB = async () => {
  if (isConnected) {
    console.log("Already connected to the database");
    return mongoose.connection;
  }
  try {
    const uri =
      process.env.MONGO_URI || "mongodb://localhost:27017/hospital_db";

    await mongoose.connect(uri, {});
    isConnected = true;
    console.log("✅ Conexión exitosa a MongoDB Hospital Server");
  } catch (error) {
    console.log("Error connecting to the database", error);
    throw error;
  }
};

export const disconnectDB = async () => {
  if (!isConnected) {
    console.log("Not connected to the database");
    return;
  }
  try {
    await mongoose.disconnect();
    isConnected = false;
    console.log("🛑 Desconectado de la base de datos de forma segura.");
  } catch (error) {
    console.log("Error disconnecting from the database", error);
    throw error;
  }
};
