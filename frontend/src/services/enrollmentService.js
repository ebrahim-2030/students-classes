import axios from "axios";

export const getStudentEnrollments = async (id) => {
  const res = await axios.get(`/api/enrollments/student-enrollments/${id}`);
  return res.data.data;
};

export const unenrollStudent = async (data) => {
  const res = await axios.post(`/api/enrollments`, data);
  return res.data;
};

export const createEnrollment = async (data) => {
  const res = await axios.post(`/api/enrollments/create`, data);
  return res.data
}

export const getEnrollmentStudents = async (id) => {
  const res = await axios.get(`/api/enrollments/class-students/${id}`);
  return res.data.data;
};


