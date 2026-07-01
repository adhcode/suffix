import { Request, Response, NextFunction } from "express";
import { ZodType, z } from "zod";

export function validate<K extends keyof Request>(
  schema: ZodType<Request[K]>,
  property: K
) {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req[property]);

    if (!result.success) {
      return res.status(400).json({
        success: false,
        errors: z.treeifyError(result.error),
      });
    }

    // overwrite with validated + typed data
    req[property] = result.data;
    next();
  };
}