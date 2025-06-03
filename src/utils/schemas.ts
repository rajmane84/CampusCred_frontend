import { z } from "zod";

// const MAX_FILE_SIZE = 5000000;
// const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];

export const signInSchema = z.object({
    email: z.string().email("Please enter a valid email").nonempty(),
    password: z
        .string()
        .min(8, "Password must be at least 8 characters")
        .nonempty(),
})

export const signUpSchema = z.object({
    name: z.string().nonempty(),
    email: z.string().email("Please enter a valid email").nonempty(),
    password: z
        .string()
        .min(8, "Password must be at least 8 characters")
        .nonempty(),
    city: z.string().min(3, "city name should be of minimum 3 letters").nonempty(),
    applicantType: z.enum(["admission seeker", "reviewer", "admin"]),
    username: z
        .string()
        .min(3, "username should be of minimum 3 letters")
        .max(20, "username can't be of more than 20 letters")
        .nonempty(),
    avatar: z
    .any()
    // .refine((file) => file?.size <= MAX_FILE_SIZE, `Max image size is 5MB.`)
    // .refine(
    //   (file) => ACCEPTED_IMAGE_TYPES.includes(file?.type),
    //   "Only .jpg, .jpeg, .png and .webp formats are supported."
    // )
})

export const verifyOtpSchema = z.object({
    email: z.string().email("Please enter a valid email").nonempty(),
    otp: z.string().nonempty()
})

export const passwordChangeSchema = z.object({
    oldPassword: z
        .string()
        .min(8, "Password must be at least 8 characters")
        .nonempty(),
    newPassword: z
        .string()
        .min(8, "Password must be at least 8 characters")
        .nonempty(),
    confirmPassword: z
        .string()
        .min(8, "Password must be at least 8 characters")
        .nonempty(),
})