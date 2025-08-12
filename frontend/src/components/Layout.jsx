import React from "react";
import { NavLink, Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-gray-900">
                Students Management
              </h1>
              <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
                <NavLink
                end
                  to="/students"
                  className={({ isActive }) =>
                    `border-b-2 px-1 pt-1 text-sm font-medium ${
                      isActive
                        ? "border-blue-500 text-blue-500"
                        : "border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700"
                    }`
                  }
                >
                  Students
                </NavLink>
                <NavLink
                  to="/classes"
                  className={({ isActive }) =>
                    `border-b-2 px-1 pt-1 text-sm font-medium ${
                      isActive
                        ? "border-blue-500 text-blue-500"
                        : "border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700"
                    }`
                  }
                >
                  Classes
                </NavLink>
                <NavLink
                  to="/enrollments"
                  className={({ isActive }) =>
                    `border-b-2 px-1 pt-1 text-sm font-medium ${
                      isActive
                        ? "border-blue-500 text-blue-500"
                        : "border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700"
                    }`
                  }
                >
                  Enrollments
                </NavLink>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;