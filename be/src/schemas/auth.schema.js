import * as z from "zod";

export const signinSchema = z.object({
    username: z
        .string("Not a string.")
        .trim()
        .min(1, "Username is required.")
        .max(21, "Username must be at most 21 characters long.")
        .transform((val) => val.toLowerCase())
        .refine((val) => /^[a-z0-9]+$/.test(val), {
            message: "Username can only contain letters and numbers.",
        }),
    password: z
        .string("Not a string.")
        .min(8, "Password must be at least 8 characters.")
        .regex(/[a-zA-Z]/, { message: "Contain at least one letter." })
        .regex(/[0-9]/, { message: "Contain at least one number." }),
});

export const registerSchema = z.object({
    username: z
        .string("Not a string.")
        .trim()
        .min(1, "Username is required.")
        .max(21, "Username must be at most 21 characters long.")
        .transform((val) => val.toLowerCase())
        .refine((val) => /^[a-z0-9]+$/.test(val), {
            message: "Username can only contain letters and numbers.",
        }),
    email: z
        .string("Not a string.")
        .trim()
        .email("Please enter a valid email.")
        .max(254, "Email must be at most 254 characters.")
        .transform((val) => val.toLowerCase()),
    password: z
        .string("Not a string.")
        .min(8, "Password must be at least 8 characters.")
        .regex(/[a-zA-Z]/, { message: "Contain at least one letter." })
        .regex(/[0-9]/, { message: "Contain at least one number." }),
    role_code: z
        .string("Not a string.")
        .trim()
        .min(1, "Role code is required.")
        .max(21, "Role code must be at most 21 characters long."),
    created_by: z
        .string("Not a string.")
        .trim()
        .min(1, "Username is required.")
        .max(21, "Username must be at most 21 characters long.")
        .transform((val) => val.toLowerCase())
        .refine((val) => /^[a-z0-9]+$/.test(val), {
            message: "Username can only contain letters and numbers.",
        }),
});

export const editUserSchema = z.object({
    username: z
        .string("Not a string.")
        .trim()
        .min(1, "Username is required.")
        .max(21, "Username must be at most 21 characters long.")
        .transform((val) => val.toLowerCase())
        .refine((val) => /^[a-z0-9]+$/.test(val), {
            message: "Username can only contain letters and numbers.",
        }),
    email: z
        .string("Not a string.")
        .trim()
        .email("Please enter a valid email.")
        .max(254, "Email must be at most 254 characters.")
        .transform((val) => val.toLowerCase()),
    password: z
        .string("Not a string.")
        .min(8, "Password must be at least 8 characters.")
        .regex(/[a-zA-Z]/, { message: "Contain at least one letter." })
        .regex(/[0-9]/, { message: "Contain at least one number." }),
    role_code: z
        .string("Not a string.")
        .trim()
        .min(1, "Role code is required.")
        .max(21, "Role code must be at most 21 characters long."),
    updated_by: z
        .string("Not a string.")
        .trim()
        .min(1, "Username is required.")
        .max(21, "Username must be at most 21 characters long.")
        .transform((val) => val.toLowerCase())
        .refine((val) => /^[a-z0-9]+$/.test(val), {
            message: "Username can only contain letters and numbers.",
        }),
});
