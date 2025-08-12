import { useParams } from "react-router-dom";
import { getSingleStudent } from "../services/StudentService";
import toast from "react-hot-toast";
import { useEffect, useState } from "react";
import {
  createEnrollment,
  getStudentEnrollments,
  unenrollStudent,
} from "../services/enrollmentService";
import { getAllClasses } from "../services/classService";

const StudentDetailsPage = () => {
  const { id } = useParams();
  const [student, setStudent] = useState(null);
  const [enrollmentsClasses, setEnrollmentClasses] = useState([]);
  const [avilableClasses, setAvilableClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState(null);

  const fetchStudent = async () => {
    try {
      const res = await getSingleStudent(id);
      if (res.success) {
        setStudent(res.data);
      } else {
        toast.error(res.message);
      }
    } catch (err) {
      if (import.meta.env.VITE_NODE_ENV === "development") {
        toast.error(err.message);
        console.log(err);
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    }
  };

  const fetchStudentEnrollments = async () => {
    try {
      const res = await getStudentEnrollments(id);
      if (res.success) {
        setEnrollmentClasses(res.data);
      }
    } catch (err) {
      if (import.meta.env.VITE_NODE_ENV === "development") {
        toast.error(err.message);
        console.log(err);
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    }
  };

  const fetchAllClasses = async () => {
    try {
      const res = await getAllClasses();
      if (res.success) {
        setAvilableClasses(res.data);
      }
    } catch (err) {
      if (import.meta.env.VITE_NODE_ENV === "development") {
        toast.error(err.message);
        console.log(err);
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    }
  };

  const handleEnrollStudent = async (e) => {
    e.preventDefault();
    if (!selectedClass) {
      toast.error("Please select a class");
      return;
    }

    try {
      const res = await createEnrollment({
        student: id,
        class: selectedClass._id,
      });
      if (res.success) {
        toast.success("Enrolled successfully");
        fetchStudentEnrollments();
        setSelectedClass(null);
      } else {
        toast.error(res.message);
      }
    } catch (err) {
      if (import.meta.env.VITE_NODE_ENV === "development") {
        toast.error(err.message);
        console.log(err.response.data.message);
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    }
  };

  const handleUnenrollStudent = async (classId) => {
    const confirm = window.confirm(
      "Are you sure, you wanna unenrolled this student?"
    );
    if (!confirm) return;
    try {
      const res = await unenrollStudent({ class: classId, student: id });

      if (res.success) {
        toast.success("Unenrolled Successfully");
        fetchStudentEnrollments();
      } else {
        toast.error("Failed to un");
      }
    } catch (err) {
      if (import.meta.env.VITE_NODE_ENV === "development") {
        toast.error(err.message);
        console.log(err);
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    }
  };

  useEffect(() => {
    fetchStudent();
    fetchStudentEnrollments();
    fetchAllClasses();
  }, [id]);

  console.log(avilableClasses);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-zinc-700 mb-2 ">
            Student Profile
          </h1>
        </div>
        <div className="border-b border-gray-200 pb-4 mb-4"></div>

        {student && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 ">
            <div>
              <h2 className="text-xl font-semibold text-gray-700 mb-4">
                Personal Information
              </h2>
              <div className="space-y-3">
                <p className="flex items-center">
                  <span className="text-gray-600 font-medium w-24 ">Name:</span>
                  <span className="text-gray-800 capitalize">
                    {student.studentName}
                  </span>
                </p>
                <p className="flex items-center">
                  <span className="text-gray-600 font-medium w-24">
                    Lastname:
                  </span>
                  <span className="text-gray-800 capitalize">
                    {student.lastname}
                  </span>
                </p>
                <p className="flex items-center">
                  <span className="text-gray-600 font-medium w-24">Email:</span>
                  <span className="text-gray-800">{student.email}</span>
                </p>
              </div>
            </div>

            <div className="bg-white rounded-lg ">
              <h2 className="text-xl font-semibold text-gray-700 mb-4">
                Class Enrollments
              </h2>

              {enrollmentsClasses.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2  gap-4">
                  {enrollmentsClasses.map((enroll, index) => (
                    <div
                      key={index}
                      className="border flex flex-col gap-2 justify-between bg-blue-500 text-white border-gray-200 rounded-lg p-4 "
                    >
                      <div>
                        <h3 className="text-lg font-medium  mb-1">
                          {enroll.title}
                        </h3>
                        <p className=" text-sm">Code: {enroll.code}</p>
                      </div>
                      <button
                        onClick={() => handleUnenrollStudent(enroll._id)}
                        className="p-1 bg-white rounded cursor-pointer text-zinc-500 text-sm font-medium"
                      >
                        Unenroll
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500">No class enrollment yet</p>
              )}
            </div>
          </div>
        )}
      </div>
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <form
          onSubmit={handleEnrollStudent}
          className="flex items-center gap-4"
        >
          {/* <div className="flex flex-col gap-1">
            <input
              className="py-2 px-4 border outline-0 border-zinc-200 rounded"
              type="text"
              name="student"
              placeholder="Name"
              value={student?.studentName}
              disabled
            />
          </div> */}
          <select
            value={selectedClass?._id || ""}
            onChange={(e) => {
              const classId = e.target.value;
              const selected = avilableClasses.find(
                (cls) => cls._id === classId
              );
              setSelectedClass(selected);
            }}
            className="py-2 px-4 border outline-0 border-zinc-200 rounded"
          >
            <option value="">Select class</option>
            {avilableClasses.map((cls) => (
              <option key={cls._id} value={cls._id}>
                {cls.title}
              </option>
            ))}
          </select>
          <button
            type="submit"
            className="py-1.5 px-6 bg-blue-500 text-white font-medium  rounded cursor-pointer "
          >
            Enroll
          </button>
        </form>
      </div>
    </div>
  );
};

export default StudentDetailsPage;
