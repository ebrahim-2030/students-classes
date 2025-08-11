import mongoose from "mongoose";

const enrollmentSchema = new mongoose.Schema(
  {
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

  },
  { timestamps: true }
);


const Enrollment = mongoose.model("Enrollment", enrollmentSchema);

export default Enrollment;
