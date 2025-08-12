import React, { useEffect, useState } from "react";
import StudentItem from "../components/StudentItem";
import { useNavigate, useParams } from "react-router-dom";
import { getEnrollmentStudents } from "../services/enrollmentService";
import toast from "react-hot-toast";
import Loader from "../components/Loader";
import { getSingleClass } from "../services/classService";

const StudentsClass = () => {
  const [students, setStudents] = useState(null);
  const [classObj, setClassObj] = useState(null);
  const { id } = useParams();

  const fetchStudents = async () => {
    try {
      const res = await getEnrollmentStudents(id);
      if (res.success) {
        setStudents(res.data);
        console.log(res.data);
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

  const fetchClass = async () => {
    try {
      const res = await getSingleClass(id);
      setClassObj(res.data);
    } catch (err) {
      if (import.meta.env.VITE_NODE_ENV === "development") {
        toast.error(err.message);
        console.log(err.response.data.message);
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    }
  };

  useEffect(() => {
    fetchStudents();
    fetchClass();
  }, []);

  return students ? (
    <div>
      {students.length > 0 ? (
        <div>
          <h1 className="mb-4 text-xl font-medium ">
            {classObj?.title} ({students.length})
          </h1>

          <div className="relative max-w-4xl overflow-y-auto bg-white px-4 shadow rounded-lg scroll-auto ">
            <table className="w-full text-sm text-zinc-500">
              <thead className="text-xs text-zinc-600 text-left uppercase">
                <tr>
                  <th scope="col" className="px-2 py-4">
                    #
                  </th>
                  <th scope="col" className="px-2 py-4">
                    Name
                  </th>
                  <th scope="col" className="px-2 py-4 max-sm:hidden">
                    Lastname
                  </th>

                  <th scope="col" className="px-2 py-4">
                    Email
                  </th>

                  <th scope="col" className="px-2 py-4">
                    Actions
                  </th>
                  <th scope="col" className="px-2 py-4">
                    Profile
                  </th>
                </tr>
              </thead>
              <tbody>
                {students.map((stu, index) => {
                  return (
                    <StudentItem
                      key={index}
                      index={index + 1}
                      stu={stu}
                      fetchStudents={fetchStudents}
                    />
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <h1 className="font-bold text-blue-500">No Enrollment yet</h1>
      )}
    </div>
  ) : (
    <Loader />
  );
};

export default StudentsClass;
