import axios from "axios";

export const getAllClasses = async () => {
  const res = await axios.get("/api/classes");
  return res.data.data;
};



export const createClass = async (formData) => {
  const res = await axios.post("/api/classes/create", formData);
  return res.data;
};

export const getSingleClass = async (id) => {
  const res = await axios.get(`/api/classes/${id}`);
  return res.data.data;
};

export const updateClass = async (formData, id) => {
  const res = await axios.put(`/api/classes/update/${id}`, formData);
  return res.data;
};

export const deleteClass = async (id) => {
  const res = await axios.delete(`/api/classes/delete/${id}`);
  return res.data;
};
