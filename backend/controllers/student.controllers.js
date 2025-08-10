import Student from "../models/Student.js";

// create student
export const createStudent = async (req, res) => {
  const { studentName, lastname, email, admissionDate } = req.body;

  try {
    if (!studentName || !lastname || !email || !admissionDate) {
      return res.status(400).json({
        success: false,
        message: "All fields are required!",
      });
    }

    const existingStudent = await Student.findOne({ email });
    if (existingStudent) {
      return res.status(400).json({
        success: false,
        message: "Email already exists",
      });
    }

    const newStudent = new Student({
      studentName,
      lastname,
      email,
      admissionDate, 
    });

    const savedStudent = await newStudent.save();

    res.status(201).json({
      success: true,
      message: "Student created successfully",
      data: savedStudent,
    });
  } catch (err) {
    console.error("ERROR IN CREATE STUDENT CONTROLLER:", err.message);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: err.message,
    });
  }
};

// get all student
export const getAllStudents = async (req, res) => {
  try {
    const students = await Student.find({});

    res.status(200).json({ success: true, data: students });
  } catch (err) {
    console.error("ERROR IN GET ALL STUDENTS CONTROLLER:", err.message);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: err.message,
    });
  }
};

// delete student
export const deleteStudent = async (req, res) => {
  const { studentId } = req.params;

  try {
    const deletedStudent = await Student.findByIdAndDelete(studentId);
    res
      .status(200)
      .json({
        success: true,
        message: "Student deleted successfully",
        data: deletedStudent,
      });
  } catch (err) {
    console.error("ERROR IN DELETE STUDENT CONTROLLER:", err.message);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: err.message,
    });
  }
};
