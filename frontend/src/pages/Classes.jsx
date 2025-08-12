import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { getAllClasses } from "../services/classService";
import ClassItem from "../components/ClassItem";
import { useNavigate } from "react-router-dom";
import Loader from "../components/Loader";

const Classes = () => {
  const [avilableClasses, setAvilableClasses] = useState(null);
  const navigate = useNavigate();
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

  useEffect(() => {
    fetchAllClasses();
  }, []);

  return avilableClasses ? (
    <div>
      <button
        onClick={() => navigate("/classes/new")}
        className="py-1.5 px-6 bg-blue-500 text-white mb-4 rounded cursor-pointer"
      >
        Add Class
      </button>
      {avilableClasses.length > 0 ? (
        <div>
          <div className="relative max-w-4xl overflow-y-auto bg-white px-4 shadow rounded-lg scroll-auto ">
            <table className="w-full text-sm text-zinc-500">
              <thead className="text-xs text-zinc-600 text-left uppercase">
                <tr>
                  <th scope="col" className="px-2 py-4">
                    #
                  </th>
                  <th scope="col" className="px-2 py-4">
                    Title
                  </th>
                  <th scope="col" className="px-2 py-4 max-sm:hidden">
                    Description
                  </th>

                  <th scope="col" className="px-2 py-4">
                    Actions
                  </th>
                  <th scope="col" className="px-2 py-4">
                    Students
                  </th>
                </tr>
              </thead>
              <tbody>
                {avilableClasses.map((cls, index) => {
                  return (
                    <ClassItem
                      key={index}
                      index={index + 1}
                      cls={cls}
                      fetchAllClasses={fetchAllClasses}
                    />
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <h1 className="font-bold text-blue-500">No Class Found!</h1>
      )}
    </div>
  ) : (
    <Loader />
  );
};

export default Classes;
