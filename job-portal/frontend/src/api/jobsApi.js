const API_URL = "http://localhost:8000/api/jobs";

export const fetchJobs = async (filters = {}) => {
  const params = new URLSearchParams(filters);
  const response = await fetch(`${API_URL}?${params}`);
  return response.json();
};

export const fetchJobById = async (id) => {
  const response = await fetch(`${API_URL}/${id}`);
  return response.json();
};
