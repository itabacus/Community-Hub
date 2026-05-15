import { z } from "zod";

export const registerSchema =
    z.object({

        email:
            z.email(),

        password:
            z.string()
                .min(6),

        firstName:
            z.string(),

        lastName:
            z.string()
                .optional(),
    });

export type RegisterDto =
    z.infer<typeof registerSchema>;