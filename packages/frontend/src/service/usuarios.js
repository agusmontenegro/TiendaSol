const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

export const loginService = async (email, password) => {
  const response = await fetch(`${BACKEND_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Error al iniciar sesión");

  return data;
};

export const registerService = async (userData) => {
  const response = await fetch(`${BACKEND_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });

  const data = await response.json();
  if (!response.ok)
    throw new Error(data.message || data.error || "Error al registrarse");

  return data;
};
