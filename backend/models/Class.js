import mongoose from "mongoose";

const classSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Student",
  },
  class: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Class",
  },
  enrollmentDate: {
    type: Date,
    default: Date.now,
  },
  grade: String,
  status: {
    type: String,
    default: "active",
  },
});

const Class = mongoose.model("Class", classSchema);

export default Class;
