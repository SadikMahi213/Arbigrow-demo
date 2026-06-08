import api from "./axiosInstance.js";
import { mockUserData } from "../constants/mockdata.js";

const isDummyBackend = import.meta.env.VITE_BACKEND_URL?.includes("dummy-api");

const mockLoginResponse = (userData) => ({
  data: {
    user: { ...userData, email_verified: true, doc_submitted: true, kyc_status: "approved", is_admin: false },
    access_token: "mock-jwt-token-" + Date.now(),
    message: "Login successful (demo mode)"
  }
});

const mockAdminResponse = () => ({
  data: {
    user: { ...mockUserData, email: "admin@arbigrow.com", username: "admin", fullName: "Admin User", is_admin: true, email_verified: true, doc_submitted: true, kyc_status: "approved" },
    access_token: "mock-admin-token-" + Date.now(),
    message: "Admin login successful (demo mode)"
  }
});

export const registerUser = (data) => {
  if (isDummyBackend) {
    return Promise.resolve(mockLoginResponse(mockUserData));
  }
  return api.post("v1/auth/signup", data);
};

export const loginUser = (data) => {
  if (isDummyBackend) {
    const isAdmin = data.email === "admin@arbigrow.com" || data.email === "admin@demo.com";
    return Promise.resolve(isAdmin ? mockAdminResponse() : mockLoginResponse(mockUserData));
  }
  return api.post("v1/auth/login", data);
};

export const forgotPassword = (data) => {
  if (isDummyBackend) {
    return Promise.resolve({ data: { message: "Reset email sent (demo mode)" } });
  }
  return api.post("v1/auth/forgot-password", data);
};

export const resetPassword = (newPassword, token) => {
  if (isDummyBackend) {
    return Promise.resolve({ data: { message: "Password reset successful (demo mode)" } });
  }
  return api.post(
    "v1/auth/reset-password",
    { new_password: newPassword },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );
};

export const verifyEmail = (data) => {
  if (isDummyBackend) {
    return Promise.resolve({ data: { message: "Email verified (demo mode)" } });
  }
  return api.post("v1/auth/verify-email", data);
};

export const resendVerificationEmail = (email) => {
  if (isDummyBackend) {
    return Promise.resolve({ data: { message: "Verification email sent (demo mode)" } });
  }
  return api.post("v1/auth/resend-verification", { email });
};
