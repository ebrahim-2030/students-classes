import Class from "../models/Class.js"

// create class
export const createClass = async (req, res) => {
  const { enrollmentDate, grade, status } = req.body;

  try {
    if (!enrollmentDate || !grade || !status) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required" });
    }

    const newClass = {
      enrollmentDate,
      grade,
      status,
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

// delete class
export const deleteClass = async (req, res) => {
  const { classId } = req.params;

  try {
    const deletedClass = await Class.findOneAndDelete(classId);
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

