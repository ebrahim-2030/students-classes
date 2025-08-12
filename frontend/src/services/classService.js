import axios from "axios";

export const getAllClasses = async ()=> {
  const res = await axios.get('/api/classes');
  return res.data;
};