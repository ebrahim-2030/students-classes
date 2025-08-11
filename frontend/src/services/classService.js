import axios from "axios";

export const getAllClasses = async (data)=> {
  const res = await axios.get('/api/classes');
  return res.data.data;
};