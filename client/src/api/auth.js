import { API_BASE } from "./config";

async function parseJson(response) {
  try {
    return await response.json();
  } catch {
    return {};
  }
}

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });

  const data = await parseJson(response);

  if (!response.ok || data.success === false) {
    const error = new Error(
      data.message || data.error || "Something went wrong. Please try again."
    );
    error.status = response.status;
    throw error;
  }

  return data;
}

export async function signupUser({ username, email, password, age }) {
  return request("/users/signup", {
    method: "POST",
    body: JSON.stringify({
      username: username.trim(),
      email: email.trim().toLowerCase(),
      password,
      age: Number(age),
    }),
  });
}

export async function loginUser({ email, password }) {
  return request("/auth/login", {
    method: "POST",
    body: JSON.stringify({
      email: email.trim().toLowerCase(),
      password,
    }),
  });
}

export async function fetchProfile(token) {
  return request("/auth/profile", {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}

