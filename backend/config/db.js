import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("DB is connect ");
  } catch (error) {
    console.log("Connection error:", error);
    process.exit(1);
  }
};
