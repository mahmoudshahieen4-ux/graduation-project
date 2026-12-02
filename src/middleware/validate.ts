// T3.10: Validation middleware using zod schemas
import { Request, Response, NextFunction } from "express";
import { z, ZodError } from "zod";

export function validate<T extends z.ZodTypeAny>(schema: T) {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      req.body = await schema.parseAsync(req.body);
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const messages = error.errors.map(e => e.message).join(". ");
        return res.status(400).json({ 
          error: messages || "البيانات المدخلة غير صالحة" 
        });
      }
      return res.status(400).json({ error: "البيانات المدخلة غير صالحة" });
    }
  };
}
