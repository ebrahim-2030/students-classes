import { useNavigate } from "react-router-dom";
import { deleteClass } from "../services/classService";
import toast from "react-hot-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";

const ClassItem = ({ cls, index }) => {
  const navigate = useNavigate();

 
  const queryClient = useQueryClient();

  // mutaion for handle delete class
  const deleteMutaion = useMutation({
    mutationFn: (id) => deleteClass(id),
    onSuccess: () => {
      toast.success("Class deleted successfully");
      queryClient.invalidateQueries(["classes"]);
    },
    onError: (err) => {
      toast.error(
        err.response?.data?.message || "Something went wrong. Please try again."
      );
    },
  });


  // handle delete class
  const handleDeleteClass = () => {
    const confirm = window.confirm(
      "Are you sure you want to delete this class?"
    );
    if (!confirm) {
      return;
    }
    deleteMutaion.mutate(cls._id);
  };

  return (
    <tr className="border-y border-zinc-300 ">
      {/* class code */}
      <td className="px-2 py-4 font-bold">{cls.code}</td>
      {/* class title */}
      <td className="px-2 py-4 capitalize">{cls.title}</td>
      {/* class description */}
      <td className="px-2 py-4 max-sm:hidden capitalize">{cls.description}</td>
      {/* action buttons (edit & delete) */}
      <td className="flex text-xs gap-3 px-2 py-4 flex-col items-center lg:flex-row  ">
        <button
          onClick={() => navigate(`/classes/edit/${cls._id}`)}
          className="border w-24 py-0.5 mt-1 rounded cursor-pointer border-blue-400 text-blue-400 bg-blue-50"
        >
          {" "}
          edit
        </button>
        <button
          onClick={handleDeleteClass}
          className="border w-24 py-0.5 mt-1 rounded cursor-pointer border-red-500 text-red-500 bg-red-50"
        >
          delete
        </button>
      </td>

      {/* view students buttons */}
      <td className="px-2 py-4  ">
        <button
          onClick={() => navigate(`students/${cls._id}`)}
          className=" underline cursor-pointer"
        >
          view students
        </button>
      </td>
    </tr>
  );
};

export default ClassItem;
