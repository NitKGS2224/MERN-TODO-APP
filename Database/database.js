import mongoose from "mongoose";
import dns from "node:dns/promises";
import dotenv from "dotenv";

dotenv.config();  
dns.setServers(["1.1.1.1", "8.8.8.8"]);

export const connectDB = async () => {
  const uri = process.env.MONGODB_URI;

  console.log("Attempting MongoDB connection to:", uri);

 
  mongoose.connection.on("connected", () => {
    console.log("Mongoose: Database connected");
  });
  try {
    await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
     
    });
    console.log("MongoDB connect() promise resolved");
  } catch (error) {
    console.error("MongoDB connection failed:", error);
    
  }
};

