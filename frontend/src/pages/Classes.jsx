import { getAllClasses } from "../services/classService";
import ClassItem from "../components/ClassItem";
import { useNavigate } from "react-router-dom";
import Loader from "../components/Loader";

import { useQuery } from "@tanstack/react-query";
import Error from "../components/Error";

const Classes = () => {
  const navigate = useNavigate();

  // fetch classes
  const { data, isLoading, isError } = useQuery({
    queryKey: ["classes"],
    queryFn: getAllClasses,
  });

  // handle loading
  if (isLoading) return <Loader />;

  // handle error
  if (isError) return <Error />;

  return (
    <div>
      <button
        onClick={() => navigate("/classes/new")}
        className="py-1.5 px-6 bg-blue-500 text-white mb-4 rounded cursor-pointer"
      >
        Add Class
      </button>
      {data.length > 0 ? (
        <div className="relative max-w-4xl overflow-y-auto bg-white px-4 shadow rounded-lg scroll-auto ">
          {/* class table */}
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

            {/* class item */}
            <tbody>
              {data.map((cls, index) => {
                return <ClassItem key={index} index={index + 1} cls={cls} />;
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <h1 className="font-bold text-blue-500">No Class Found!</h1>
      )}
    </div>
  );
};

export default Classes;
