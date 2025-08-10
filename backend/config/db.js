import mongoose from "mongoose";

export const connectToDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("CONNECTED TO DB");
  } catch (err) {
    console.log("FAILED TO CONNECT TO DB");
    process.exit(1);
  }
};
