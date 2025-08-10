import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    lastname: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    admissionDate: Date,
    enrollments: [
      {
        type: Schema.Types.ObjectId,
        ref: "Enrollment",
      },
    ],
    
  },
  { timestamps: true }
);

const Student = mongoose.model("Student", studentSchema);

export default Student;
