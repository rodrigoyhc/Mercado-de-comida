import axiosClient from './axiosClient.js';

export async function getPuestos(filters = {}, signal) {
  const params = {};
  if (filters.zona) params.zona = filters.zona;
  if (filters.tipo) params.tipo = filters.tipo;
  if (filters.search?.trim()) params.search = filters.search.trim();

  const response = await axiosClient.get('/puestos', { params, signal });
  return response.data;
}

export async function getPuestoById(id, signal) {
  const safeId = encodeURIComponent(id);
  const response = await axiosClient.get(`/puestos/${safeId}`, { signal });
  return response.data;
}

export async function createPuesto(payload, signal) {
  const response = await axiosClient.post('/puestos', payload, { signal });
  return response.data;
}

export async function updatePuesto(id, payload, signal) {
  const safeId = encodeURIComponent(id);
  const response = await axiosClient.put(`/puestos/${safeId}`, payload, { signal });
  return response.data;
}

export async function deletePuesto(id, signal) {
  const safeId = encodeURIComponent(id);
  const response = await axiosClient.delete(`/puestos/${safeId}`, { signal });
  return response.data;
}
