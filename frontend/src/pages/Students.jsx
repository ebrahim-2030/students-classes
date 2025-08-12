import React, { useEffect, useState } from "react";
import { getAllStudents } from "../services/StudentService";
import StudentItem from "../components/StudentItem";
import { useNavigate } from "react-router-dom";
import Loader from "../components/Loader";

const Students = () => {
  const [students, setStudents] = useState(null);

  const navigate = useNavigate();

  const fetchStudents = async () => {
    try {
      const students = await getAllStudents();
      setStudents(students);
      console.log(students);
    } catch (err) {
      console.log("Something went wrong", err.message);
    }
  };
  useEffect(() => {
    fetchStudents();
  }, []);

  return students ? (
    <div>
      <button
        onClick={() => navigate("/students/new")}
        className="py-1.5 px-6 bg-blue-500 text-white mb-4 rounded cursor-pointer"
      >
        Add Student
      </button>
      {students.length > 0 ? (
        <div>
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
        <h1 className="font-bold text-blue-500">No Student Found!</h1>
      )}
    </div>
  ) : (
    <Loader />
  );
};

export default Students;
