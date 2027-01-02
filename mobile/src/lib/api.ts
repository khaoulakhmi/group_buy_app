import axios from "axios";

import { env } from "@/constants/env";

export const api = axios.create({
  baseURL: env.API_URL,

  timeout: 10000,

  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});