import * as yup from "yup";

const passwordReg = /^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s]).{8,}$/;
const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export const registerSchema = yup.object({
  fullName: yup.string().trim().required().min(3),
  email: yup
    .string()
    .email()
    .trim()
    .required("Please enter a valid email address")
    .matches(emailRegex),
  password: yup
    .string()
    .trim()
    .required()
    .matches(
      passwordReg,
      "Password must be at least 8 characters long and contain at least one uppercase letter"
    ),
  confirmPassword: yup
    .string()
    .trim()
    .required()
    .oneOf([yup.ref("password")], "Passwords must match"),
  agreeTerms: yup
    .boolean()
    .oneOf([true], "You must agree to the Terms of Service and Privacy Policy"),
});