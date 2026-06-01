import { TryCatchResult } from "@/types/shared.types";

export const tryCatch = async <T, E = Error>(promise: Promise<T>): Promise<TryCatchResult<T, E>> => {
  try {
    const result = await promise;
    return [result, null] as const;
  } catch (error: unknown) {
    return [null, error as E] as const;
  }
};
