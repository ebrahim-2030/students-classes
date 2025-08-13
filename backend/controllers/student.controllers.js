import Enrollment from "../models/Enrollment.js";
import Student from "../models/Student.js";

// create student
export const createStudent = async (req, res) => {
  const { studentName, lastname, email } = req.body;

  try {
    if (!studentName || !lastname || !email) {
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

// get signle studnet by id
export const getSingleStudent = async (req, res) => {
  const { id } = req.params;

  try {
    const student = await Student.findById(id);

    if (!student) {
      return res
        .status(404)
        .json({ success: false, message: "Student not found" });
    }

    res.status(200).json({ success: true, data: student });
  } catch (err) {
    console.error("ERROR IN GET STUDENT CONTROLLER:", err.message);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: err.message,
    });
  }
};

// delete student
export const deleteStudent = async (req, res) => {
  const { id } = req.params;

  try {
    const deletedStudent = await Student.findByIdAndDelete(id);

    if (!deletedStudent) {
      return res
        .status(404)
        .json({ success: false, message: "Student not found" });
    }

    // await Enrollment.findByIdAndDelete(id)

    res.status(200).json({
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

// update student
export const updateStudent = async (req, res) => {
  const { id } = req.params;
  const { studentName, lastname, email } = req.body;
  try {
    const student = await Student.findById(id);

    if (!student) {
      return res
        .status(404)
        .json({ success: false, message: "Student not found" });
    }

    const updatedStudetn = await Student.findByIdAndUpdate(
      student._id,
      {
        studentName,
        lastname,
        email,
      },
      { new: true }
    );

    res.status(200).json({ success: true, data: updatedStudetn });
  } catch (error) {
    console.error("ERROR IN UPDATE STUDENT CONTROLLER:", err.message);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: err.message,
    });
  }
};
