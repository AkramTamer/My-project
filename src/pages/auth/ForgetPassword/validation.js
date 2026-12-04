import * as yup from "yup";

const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export const forgotPasswordSchema = yup.object({
  email: yup
    .string()
    .email()
    .trim()
    .required("Please enter a valid email address")
    .matches(emailRegex),
});