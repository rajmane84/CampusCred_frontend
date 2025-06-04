import axios from "axios";

export const SignUpApi = axios.create({
  baseURL: "http://localhost:8000",
  headers: {
    "Content-Type": "multipart/form-data",
  },
});

export const SignInApi = axios.create({
  baseURL: "http://localhost:8000",
  headers: {
    "Content-Type": "application/json",
  },
  method: "POST",
});

export const GoogleLoginApi = axios.create({
  baseURL: "http://localhost:8000/auth",
});
