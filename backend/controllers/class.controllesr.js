import Class from "../models/Class.js";
import Enrollment from "../models/Enrollment.js";

// create class
export const createClass = async (req, res) => {
  const { title, code, description } = req.body;

  try {
    if (!title || !code) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required" });
    }

    const newClass = {
      title,
      code,
      description
    };

    const savedClass = await Class.create(newClass);

    res.status(201).json({
      success: true,
      message: "Class created successfully",
      data: savedClass,
    });
  } catch (err) {
    console.error("ERROR IN CREATE CLASS CONTROLLER:", err);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: err.message,
    });
  }
};

// get all classes
export const getAllClasses = async (req, res) => {
  try {
    const allClasses = await Class.find({});

    res.status(200).json({ success: true, data: allClasses });
  } catch (err) {
    console.error("ERROR IN GET ALL CLASSES CONTROLLER:", err.message);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: err.message,
    });
  }
};

// get class by id
export const getSingleClass = async (req, res) => {
  const { id } = req.params;

  try {
    const singeClass = await Class.findById(id);

    if (!singeClass) {
      return res
        .status(404)
        .json({ success: false, message: "Class not found" });
    }

    res.status(200).json({ success: true, data: singeClass });
  } catch (err) {
    console.error("ERROR IN GET SINGLE CLASS CONTROLLER:", err.message);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: err.message,
    });
  }
};

// delete a class
export const deleteClass = async (req, res) => {
  const { id } = req.params;

  try {
   
    const classEnrollments = await Enrollment.find({class: id}).populate("student");
    if (classEnrollments.length > 0) {
      return res.status(400).json({success: false, message: "Cannot delete class, it has enrollments."})
    }
    const deletedClass = await Class.findOneAndDelete(id);

    if (!deletedClass) {
      return res
        .status(404)
        .json({ success: false, message: "Class not found" });
    }
    res.status(200).json({ success: false, data: deletedClass });
  } catch (err) {
    console.error("ERROR IN DELETE CLASS CONTROLLER:", err.message);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: err.message,
    });
  }
};

// update a class
export const updateClass = async (req, res) => {
  const { id } = req.params;
  const { title, code, description } = req.body;

  try {
    const existingClass = await Class.findById(id);

    if (!existingClass) {
      return res
        .status(404)
        .json({ success: true, message: "Class not found" });
    }

    const updatedClass = await Class.findByIdAndUpdate(
      existingClass._id,
      {
        title,
        code,
        description,
      },
      { new: true }
    );

    res.status(200).json({success: true, data: updatedClass});
  } catch (err) {
    console.error("ERROR IN UPDATE CLASS CONTROLLER:", err.message);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: err.message,
    });
  }
};
