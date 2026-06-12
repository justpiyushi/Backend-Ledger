import mongoose from "mongoose";
import config from "../config/config.js";

const connectDB = async () => {
  await mongoose.connect(config.MONGODB_URI);

  console.log("Connected to DB");
};

export default connectDB;
