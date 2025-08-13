import React, { useEffect } from "react";
import { deleteStudent, getAllStudents } from "../services/StudentService";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";

const StudentItem = ({ stu, index }) => {
  
  // define useNavigate hook
  const navigate = useNavigate();

  const queryClient = useQueryClient();

  // mutation for student delte
  const deleteMutation = useMutation({
    mutationFn: (id) => deleteStudent(id),
    onSuccess: () => {
      toast.success("Student Deleted successfully");
      queryClient.invalidateQueries(["students"]);
    },
    onError: (err) => {
      toast.error(
        err.response?.data?.message || "Something went wrong, please try again"
      );
    },
  });

  // handle student delte
  const handleDeleteStudent = () => {
    const confirm = window.confirm(
      "Are you sure, you wanna delete this record?"
    );

    if (!confirm) return;

    deleteMutation.mutate(stu._id);
  };

  return (
    <tr className="border-y border-zinc-300">
      {/* student id */}
      <th className="px-2 py-4">{index}</th>
      {/* student name */}
      <td className="px-2 py-4 capitalize">{stu.studentName}</td>
      {/* student lastname */}
      <td className="px-2 py-4 max-sm:hidden capitalize">{stu.lastname}</td>
      {/* student email */}
      <td className="px-2 py-4 max-sm:hidden">{stu.email}</td>
      {/* action buttons (edit & delete) */}
      <td className="flex text-xs gap-3 px-2 py-4 flex-col items-center lg:flex-row  ">
        <button
          onClick={() => navigate(`/students/edit/${stu._id}`)}
          className="border w-24 py-0.5 mt-1 rounded cursor-pointer border-blue-400 text-blue-400 bg-blue-50"
        >
          {" "}
          edit
        </button>
        <button
          onClick={handleDeleteStudent}
          className="border w-24 py-0.5 mt-1 rounded cursor-pointer border-red-500 text-red-500 bg-red-50"
        >
          delete
        </button>
      </td>

      {/* view profile button */}
      <td className="px-2 py-4 ">
        <button
          onClick={() => navigate(`details/${stu._id}`)}
          className=" underline cursor-pointer"
        >
          view profile
        </button>
      </td>
    </tr>
  );
};

export default StudentItem;
