import { useParams } from "react-router-dom";
import { getSingleStudent } from "../services/StudentService";
import toast from "react-hot-toast";
import { useState } from "react";
import {
  createEnrollment,
  getStudentEnrollments,
  unenrollStudent,
} from "../services/enrollmentService";
import { getAllClasses } from "../services/classService";
import Loader from "../components/Loader";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";

const StudentDetailsPage = () => {
  // get studen id from params
  const { id } = useParams();

  // state for store selected class
  const [selectedClass, setSelectedClass] = useState(null);

  const queryClient = useQueryClient();

  // fetch student data
  const {
    data: student,
    isError: studentError,
    isLoading: studentLoading,
  } = useQuery({
    queryKey: ["student", id],
    queryFn: () => getSingleStudent(id),
  });

  // fetch enrollments classes
  const {
    data: enrollmentsClasses = [],
    isLoading: enrollmentsClassesLoading,
    error: enrollmentsClassesError,
  } = useQuery({
    queryKey: ["enrollments", id],
    queryFn: () => getStudentEnrollments(id),
  });

  // fetch avilable classes
  const {
    data: avilableClasses = [],
    isLoading: avilableClassesLoading,
    isError: avilableClassesError,
  } = useQuery({
    queryKey: ["classes"],
    queryFn: getAllClasses,
  });

  // mutation for student enrollment
  const enrollMutation = useMutation({
    mutationFn: (data) => createEnrollment(data),

    onSuccess: () => {
      toast.success("Enrolled Successfully");
      queryClient.invalidateQueries(["enrollments", id]);
    },
    onError: (err) => {
      toast.error(err.response?.data?.message);
    },
  });

  // handle studnet enrollment
  const handleEnrollStudent = (e) => {
    e.preventDefault();
    if (!selectedClass) {
      return toast.error("Please select a class");
    }

    enrollMutation.mutate({ student: id, class: selectedClass._id });
  };

  // mutation for student unenrollment
  const unenrollMutation = useMutation({
    mutationFn: (data) => unenrollStudent(data),
    onSuccess: () => {
      toast.success("Unenrolled Successfully");
      queryClient.invalidateQueries(["enrollments", id]);
    },
    onError: (err) => {
      toast.error(err.response?.data?.message);
    },
  });

  // handle student unenrollment
  const handleUnenrollStudent = (classId) => {
    const confirm = window.confirm(
      "Are you sure, you wanna unenrolled this student?"
    );
    if (!confirm) return;

    unenrollMutation.mutate({
      class: classId,
      student: id,
    });
  };

  // handle errors
  useEffect(() => {
    if (studentError || enrollmentsClassesError || avilableClassesError) {
      const err =
        studentError || enrollmentsClassesError || avilableClassesError;
      toast.error(err.response?.data?.message);
    }
  }, []);

  // handle loading
  if (studentLoading || enrollmentsClassesLoading || avilableClassesLoading) {
    return <Loader />;
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-md p-10 mb-6">
        <div className="flex justify-between items-center max-sm:flex-col max-sm:gap-4">
          {/* title */}
          <h1 className="text-3xl font-bold text-zinc-700 mb-2 ">
            Student Profile
          </h1>
          <div>
            <form
              onSubmit={handleEnrollStudent}
              className="flex items-center gap-4"
            >
              {/* class field */}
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

              {/* enroll button */}
              <button
                type="submit"
                className="py-1.5 px-6 bg-blue-500 text-white font-medium  rounded cursor-pointer "
              >
                Enroll
              </button>
            </form>
          </div>
        </div>
        <div className="border-b border-gray-200 pb-4 mb-4"></div>

        {student && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 ">
            {/* personal info */}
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

            {/* student enrollments  */}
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
                          {enroll?.title}
                        </h3>
                        <p className=" text-sm">Code: {enroll?.code}</p>
                      </div>
                      <button
                        onClick={() => handleUnenrollStudent(enroll?._id)}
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
    </div>
  );
};

export default StudentDetailsPage;
