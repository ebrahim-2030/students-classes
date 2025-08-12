import Enrollment from "../models/Enrollment.js";
import Class from "../models/Class.js";
import Student from "../models/Student.js";

// create enrollment
export const createEnrollment = async (req, res) => {
  const { student: studentId, class: classId } = req.body;

  try {
    if (!studentId || !classId) {
      return res
        .status(400)
        .json({ success: false, message: "All fiels are required" });
    }

    const student = await Student.findById(studentId);
    const classObj = await Class.findById(classId);

    if (!student || !classObj) {
      return res
        .status(404)
        .json({ success: false, message: "Student or class not found" });
    }

    const existingEnrollment = await Enrollment.findOne({
      student: studentId,
      class: classId,
    });
    if (existingEnrollment) {
      return res.status(400).json({
        success: false,
        message: "Enrollment already exists",
        data: null,
      });
    }


    const enrollment = await Enrollment.create({
      student: studentId,
      class: classId,
    });

    res.status(201).json({ success: true, data: enrollment });
  } catch (err) {
    console.error("ERROR IN CREATE ENROLLMENT CONTROLLER:", err.message);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: err.message,
    });
  }
};

// get studetns in a class
export const getStudentInCalss = async (req, res) => {
  const { id } = req.params;
  try {
    const enrollments = await Enrollment.find({ class: id }).populate(
      "student"
    );

    if (!enrollments) {
      return res
        .status(404)
        .json({ success: false, message: "Students not found" });
    }

    const students = enrollments.map((enroll) => enroll.student);
    console.log(students);

    res.status(200).json({ success: true, data: students });
  } catch (err) {
    console.log("ERROR IN GET_STUDENT_IN_CLASS CONTROLLER", err.message);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: err.message,
    });
  }
};

// get student enrollments
export const getStudentEnrollment = async (req, res) => {
  const { id } = req.params;

  try {
    const enrollments = await Enrollment.find({ student: id }).populate(
      "class"
    );

    if (!enrollments) {
      return res
        .status(404)
        .json({ success: false, message: "Students not found" });
    }

    const enrollmentClasses = enrollments.map((enroll) => enroll.class);

    res.status(200).json({ success: true, data: enrollmentClasses });
  } catch (error) {
    console.log("ERROR IN GET_STUDENT_ENROLLMENTS CONTROLLER", err.message);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: err.message,
    });
  }
};

// unenroll student
export const unenrollStudent = async (req, res) => {
  const { student: studentId, class: classId } = req.body;
  console.log(studentId, classId);
  try {
    if (!studentId || !classId) {
      return res
        .status(400)
        .json({ success: false, message: "All fiels are required" });
    }

    await Enrollment.deleteOne({ student: studentId, class: classId });

    res.status(200).json({ success: true, message: "Unenrolled successfully" });
  } catch (err) {
    console.error("ERROR IN UNENROLLMENT CONTROLLER:", err.message);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: err.message,
    });
  }
};
