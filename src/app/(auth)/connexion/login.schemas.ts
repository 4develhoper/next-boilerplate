import { object, string } from "zod";

export const zLoginPayload = object({
  phone: string().min(8).max(15),
  password: string().min(6).max(100),
});
