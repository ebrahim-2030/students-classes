import React, { useEffect } from "react";
import StudentItem from "../components/StudentItem";
import { useParams } from "react-router-dom";
import { getEnrollmentStudents } from "../services/enrollmentService";
import toast from "react-hot-toast";
import Loader from "../components/Loader";
import { getSingleClass } from "../services/classService";
import { useQuery } from "@tanstack/react-query";

const StudentsClass = () => {
  // get class id from params
  const { id } = useParams();

  // fetch class enrollments
  const {
    data: enrollments = [],
    isLoading: enrollmentsLoading,
    isError: enrollmentsError,
  } = useQuery({
    queryKey: ["enrollments", id],
    queryFn: () => getEnrollmentStudents(id),
  });

  // fetch class data
  const {
    data: classObj,
    isLoading: classObjLoading,
    isError: classObjError,
  } = useQuery({
    queryKey: ["class", id],
    queryFn: () => getSingleClass(id),
  });

  // handle errors
  useEffect(() => {
    if (enrollmentsError || classObjError) {
      const err = enrollmentsError || classObjError;

      toast.error(err.response?.data?.message);
    }
  }, [enrollmentsError, classObjError]);


  // handle loading
  if (enrollmentsLoading || classObjLoading) {
    return <Loader />;
  }

  return (
    <div>
      {enrollments.length > 0 ? (
        <div>
          {/* class title */}
          <h1 className="mb-4 text-xl font-medium ">{classObj?.title}</h1>

          <div className="relative max-w-4xl overflow-y-auto bg-white px-4 shadow rounded-lg scroll-auto ">
            {/* class table */}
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
                {enrollments.map((stu, index) => {
                  return (
                    <StudentItem key={index} index={index + 1} stu={stu} />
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
  );
};

export default StudentsClass;
