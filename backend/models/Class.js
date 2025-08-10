import mongoose from "mongoose";

const classSchema = new mongoose.Schema({
  student: {
    type: Schema.Types.ObjectId,
    ref: "Student",
    required: true,
  },
  class: {
    type: Schema.Types.ObjectId,
    ref: "Class",
    required: true,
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
