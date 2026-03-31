const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

function getToken() {
  return localStorage.getItem("cm_token") || "";
}

function jsonHeaders() {
  const token = getToken();
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

async function parseResponse(res) {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data?.message || "Request failed");
  }
  return data;
}

export function setAuth(token) {
  if (token) localStorage.setItem("cm_token", token);
  else localStorage.removeItem("cm_token");
}

export async function apiRegister(payload) {
  const res = await fetch(`${API_BASE}/api/auth/register`, {
    method: "POST",
    headers: jsonHeaders(),
    body: JSON.stringify(payload),
  });
  return parseResponse(res);
}

export async function apiLogin(payload) {
  const res = await fetch(`${API_BASE}/api/auth/login`, {
    method: "POST",
    headers: jsonHeaders(),
    body: JSON.stringify(payload),
  });
  return parseResponse(res);
}

export async function apiGetPosts() {
  const res = await fetch(`${API_BASE}/api/posts`, { headers: jsonHeaders() });
  return parseResponse(res);
}

export async function apiGetUser(id) {
  const res = await fetch(`${API_BASE}/api/users/${id}`, { headers: jsonHeaders() });
  return parseResponse(res);
}

export async function apiGetDirectoryUsers() {
  const res = await fetch(`${API_BASE}/api/users/directory/list`, { headers: jsonHeaders() });
  return parseResponse(res);
}

export async function apiGetMessages(userId) {
  const res = await fetch(`${API_BASE}/api/messages/${userId}`, { headers: jsonHeaders() });
  return parseResponse(res);
}

export async function apiSendMessage(payload) {
  const res = await fetch(`${API_BASE}/api/messages`, {
    method: "POST",
    headers: jsonHeaders(),
    body: JSON.stringify(payload),
  });
  return parseResponse(res);
}

export async function apiCreateCall(payload) {
  const res = await fetch(`${API_BASE}/api/calls`, {
    method: "POST",
    headers: jsonHeaders(),
    body: JSON.stringify(payload),
  });
  return parseResponse(res);
}

export async function apiUpdateCallStatus(id, status) {
  const res = await fetch(`${API_BASE}/api/calls/${id}/status`, {
    method: "PATCH",
    headers: jsonHeaders(),
    body: JSON.stringify({ status }),
  });
  return parseResponse(res);
}

export async function apiChangePassword(payload) {
  const res = await fetch(`${API_BASE}/api/auth/change-password`, {
    method: "POST",
    headers: jsonHeaders(),
    body: JSON.stringify(payload),
  });
  return parseResponse(res);
}

export async function apiCreateCertificate(formData) {
  const token = getToken();
  const res = await fetch(`${API_BASE}/api/certificates`, {
    method: "POST",
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    body: formData,
  });
  return parseResponse(res);
}

export async function apiDeleteCertificate(id) {
  const res = await fetch(`${API_BASE}/api/certificates/${id}`, {
    method: "DELETE",
    headers: jsonHeaders(),
  });
  return parseResponse(res);
}

export async function apiCreatePost(formData) {
  const token = getToken();
  const res = await fetch(`${API_BASE}/api/posts`, {
    method: "POST",
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    body: formData,
  });
  return parseResponse(res);
}

export async function apiUpdatePost(id, formData) {
  const token = getToken();
  const res = await fetch(`${API_BASE}/api/posts/${id}`, {
    method: "PUT",
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    body: formData,
  });
  return parseResponse(res);
}

export async function apiDeletePost(id) {
  const res = await fetch(`${API_BASE}/api/posts/${id}`, {
    method: "DELETE",
    headers: jsonHeaders(),
  });
  return parseResponse(res);
}

export async function apiUpdateProfile(id, formData) {
  const token = getToken();
  const res = await fetch(`${API_BASE}/api/users/${id}`, {
    method: "PUT",
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    body: formData,
  });
  return parseResponse(res);
}

