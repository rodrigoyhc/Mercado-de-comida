import axiosClient from './axiosClient.js';

export async function loginRequest(credentials, signal) {
  const response = await axiosClient.post('/auth/login', credentials, { signal });
  return response.data;
}

export async function registerRequest(payload, signal) {
  const response = await axiosClient.post('/auth/register', payload, { signal });
  return response.data;
}
