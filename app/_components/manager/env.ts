import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

export const env = createEnv({
  client: {
    NEXT_PUBLIC_LINQ_PHONE_NUMBER: z.string().min(1).default("+12025550123"),
  },
  experimental__runtimeEnv: {
    NEXT_PUBLIC_LINQ_PHONE_NUMBER: process.env.NEXT_PUBLIC_LINQ_PHONE_NUMBER,
  },
});
