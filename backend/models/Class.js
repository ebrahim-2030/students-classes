import mongoose from "mongoose";

const classSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  code: {
    type: String,
    required: true
  },
  description: String
  
}, {timestamps: true});

const Class = mongoose.model("Class", classSchema);

export default Class;
