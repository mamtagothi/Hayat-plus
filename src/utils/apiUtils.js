// src/utils/apiUtils.js
import axios from 'axios';

export const apiGet = async (url) => {
  const response = await axios.get(url);
  return response.data;
};

export const apiPost = async (url, data) => {
  const response = await axios.post(url, data);
  return response.data;
};

export const apiPatch = async (url, data) => {
  const response = await axios.patch(url, data);
  return response.data;
};

export const apiDelete = async (url) => {
  const response = await axios.delete(url);
  return response.data || true;
};
