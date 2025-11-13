import { z } from "zod";

const envSchema = z.object({
  VITE_REACT_APP_API_URL: z.string({ message: "API URL is required" }).min(1),
  VITE_REACT_APP_PRODUCTION: z.enum(["development", "production"]).default("development"),
  VITE_REACT_APP_ENC_KEY: z.string({ message: "Encryption key is required" }).min(1),
  VITE_REACT_APP_ENCRYPTION_ENABLE: z.enum(["true", "false"]).default("true")
});

export const env = envSchema.parse({
  VITE_REACT_APP_API_URL: import.meta.env.VITE_REACT_APP_API_URL,
  VITE_REACT_APP_PRODUCTION: import.meta.env.VITE_REACT_APP_PRODUCTION,
  VITE_REACT_APP_ENC_KEY: import.meta.env.VITE_REACT_APP_ENC_KEY,
  VITE_REACT_APP_ENCRYPTION_ENABLE: import.meta.env.VITE_REACT_APP_ENCRYPTION_ENABLE
});
