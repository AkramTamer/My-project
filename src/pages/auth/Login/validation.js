import * as yup from "yup";

const passwordReg = /^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s]).{3,7}$/;
const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
export const registerSchema = yup.object({
  username: yup.string().trim().required().min(3),
  email: yup.string().email().trim().required("Please enter a valid email address").matches(emailRegex, "Invalid email address"),
  password: yup.string().trim().required().matches(passwordReg,
    "Password must be at least 7 characters long and contain at least one uppercase letter, one number, and one special character.",
    )
});
