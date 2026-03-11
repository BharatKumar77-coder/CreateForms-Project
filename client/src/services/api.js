import axios from 'axios';

const API = axios.create({ baseURL: '/api' });

// ── Form APIs ──
export const getForms = () => API.get('/forms');
export const getForm = (id) => API.get(`/forms/${id}`);
export const createForm = (data) => API.post('/forms', data);
export const updateForm = (id, data) => API.put(`/forms/${id}`, data);
export const deleteForm = (id) => API.delete(`/forms/${id}`);
export const duplicateForm = (id) => API.post(`/forms/${id}/duplicate`);

// ── Response APIs ──
export const submitResponse = (formId, answers) =>
  API.post(`/responses/${formId}`, { answers });
export const getResponses = (formId) => API.get(`/responses/${formId}`);
export const downloadResponses = (formId) =>
  API.get(`/responses/${formId}/download`, { responseType: 'blob' });
