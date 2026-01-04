"use server";

import axios from "axios";
import { cookies } from "next/headers";
import { UnauthorizedError } from "./errors";

const axiosServer = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true,
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
  }
});

axiosServer.interceptors.request.use(async (config) => {
  const cookieStore = await cookies();
  const cookieHeader = cookieStore.toString();

  if (cookieHeader) {
    config.headers.Cookie = cookieHeader;
  }

  return config;
});

axiosServer.interceptors.response.use(
  (res) => res,
  (error) => {
    const status = error.response?.status;
    const contentType = error.response?.headers?.["content-type"];

    if (status === 401 || contentType?.includes("text/html")) {
      const unauthorizedError = new UnauthorizedError();
      throw Object.assign(unauthorizedError, {
        digest: 'UNAUTHORIZED',
        name: 'UnauthorizedError'
      });
    }

    throw error;
  }
);

export default axiosServer;