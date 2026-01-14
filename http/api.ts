import axios from "axios";
import { AxiosResponse } from "axios";
import { InternalAxiosRequestConfig } from "axios";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

if (!BASE_URL) {
  throw new Error("Error: Missing BASE_URL in environment");
}

export const API = axios.create({
  baseURL: BASE_URL,
  timeout: 10_000,
});

API.interceptors.request.use((request: InternalAxiosRequestConfig) => {
  request.headers.set("Accept", "application/json");
  request.headers.set("Content-Type", "application/json");

  return request;
});

API.interceptors.response.use((response: AxiosResponse) => {
  return response;
});