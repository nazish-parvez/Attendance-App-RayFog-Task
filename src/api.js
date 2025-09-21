import axios from "axios";

const BASE_URL = "https://attencance.nearbydoctors.in/public/api";

export const loginUser = (data) => axios.post(`${BASE_URL}/login`, data);

export const registerUser = (data) => axios.post(`${BASE_URL}/register`, data);

export const punch = (token, data) =>
  axios.post(`${BASE_URL}/employee/punch-in`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
  
export const checkPunchStatus = (token) =>
  axios.get(`${BASE_URL}/employee/check-punch-in`, {
    headers: { Authorization: `Bearer ${token}` },
  });
