const BASE_URL = import.meta.env.VITE_API_URL;

async function request(endpoint, payload) {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong. Please try again.");
  }

  return data;
}

export function signupUser(payload) {
  return request("/auth/signup", payload);
}

export function verifyOtpCode(payload) {
  return request("/auth/verify-otp", payload);
}

export function resendOtpCode(payload) {
  return request("/auth/resend-otp", payload);
}

export function loginUser(payload) {
  return request("/auth/login", payload);
}

export function forgotPasswordRequest(payload) {
  return request("/auth/forgot-password", payload);
}


export function resetPasswordRequest(payload) {
  return request("/auth/reset-password", payload);
}

