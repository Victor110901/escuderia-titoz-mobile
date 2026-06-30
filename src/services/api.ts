import axios, { AxiosError } from "axios";
import { env } from "../config/env";
import { tokenStorage } from "./tokenStorage";

let onUnauthorized: (() => void) | null = null;

export const api = axios.create({
  baseURL: env.apiBaseUrl,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(async (config) => {
  const token = await tokenStorage.getToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      onUnauthorized?.();
    }

    return Promise.reject(error);
  },
);

export function setUnauthorizedHandler(handler: (() => void) | null) {
  onUnauthorized = handler;
}

export function extractApiError(error: unknown) {
  if (axios.isAxiosError(error)) {
    const message = error.response?.data as { message?: string | string[] };

    if (Array.isArray(message?.message)) {
      return message.message.join(" ");
    }

    return message?.message ?? "Não foi possível concluir a ação.";
  }

  return "Não foi possível concluir a ação.";
}
