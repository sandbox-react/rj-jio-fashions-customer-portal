import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL;

// ================= TOKEN =================

const getToken = () => localStorage.getItem("token");

// ================= HEADERS =================

const getHeaders = (isFile = false) => {
  const token = getToken();

  const headers = {
    ...(token && {
      Authorization: `Bearer ${token}`,
    }),
  };

  if (!isFile) {
    headers["Content-Type"] = "application/json";
  }

  return headers;
};

// ================= GET =================

export const getData = async (url, params = {}) => {
  try {
    const response = await axios.get(
      `${BASE_URL}${url}`,
      {
        headers: getHeaders(),
        params,
      }
    );

    return response.data;
  } catch (error) {
    throw (
      error?.response?.data || {
        success: false,
        message: error.message,
      }
    );
  }
};

// ================= POST =================

export const postData = async (url, data = {}) => {
  try {
    const response = await axios.post(
      `${BASE_URL}${url}`,
      data,
      {
        headers: getHeaders(),
      }
    );

    return response.data;
  } catch (error) {
    throw (
      error?.response?.data || {
        success: false,
        message: error.message,
      }
    );
  }
};

// ================= FILE UPLOAD =================

export const uploadFile = async (
  url,
  formData
) => {
  try {
    const response = await axios.post(
      `${BASE_URL}${url}`,
      formData,
      {
        headers: getHeaders(true),
      }
    );

    return response.data;
  } catch (error) {
    throw (
      error?.response?.data || {
        success: false,
        message: error.message,
      }
    );
  }
};

// ================= PUT =================

export const putData = async (
  url,
  data = {}
) => {
  try {
    const response = await axios.put(
      `${BASE_URL}${url}`,
      data,
      {
        headers: getHeaders(),
      }
    );

    return response.data;
  } catch (error) {
    throw (
      error?.response?.data || {
        success: false,
        message: error.message,
      }
    );
  }
};

// ================= PATCH =================

export const patchData = async (
  url,
  data = {}
) => {
  try {
    const response = await axios.patch(
      `${BASE_URL}${url}`,
      data,
      {
        headers: getHeaders(),
      }
    );

    return response.data;
  } catch (error) {
    throw (
      error?.response?.data || {
        success: false,
        message: error.message,
      }
    );
  }
};

// ================= DELETE =================

export const deleteData = async (url) => {
  try {
    const response = await axios.delete(
      `${BASE_URL}${url}`,
      {
        headers: getHeaders(),
      }
    );

    return response.data;
  } catch (error) {
    throw (
      error?.response?.data || {
        success: false,
        message: error.message,
      }
    );
  }
};

// ================= DELETE WITH BODY =================

export const deleteDataWithBody = async (
  url,
  data = {}
) => {
  try {
    const response = await axios.delete(
      `${BASE_URL}${url}`,
      {
        headers: getHeaders(),
        data,
      }
    );

    return response.data;
  } catch (error) {
    throw (
      error?.response?.data || {
        success: false,
        message: error.message,
      }
    );
  }
};