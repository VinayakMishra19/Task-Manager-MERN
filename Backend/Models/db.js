import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();
const DB_URL = process.env.DB_URL;

const ConnectDB = async () => {
  try {
    await mongoose.connect(DB_URL);
    console.log("Connected To Database Successfully");
  } catch (error) {
    console.log(`Smething went wrong- ${error}`);
  }
};

export default ConnectDB;
