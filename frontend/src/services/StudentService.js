import axios from "axios";

export const getAllStudents = async () => {
  const res = await axios.get("/api/students");
  return res.data.data;
};

export const createStudent = async (formData) => {
  const res = await axios.post("/api/students/create", formData);
  return res.data;
};

export const deleteStudent = async (id) => {
  const res = await axios.delete(`/api/students/delete/${id}`);
  return res.data;
};

export const getSingleStudent = async (id) => {
  const res = await axios.get(`/api/students/${id}`);
  return res.data.data;
};

export const updateStudent = async (id, formData) => {
  const res = await axios.put(`/api/students/update/${id}`, formData);
  return res.data;
};
