import * as yup from "yup";

const passwordReg = /^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s]).{8,}$/;

export const resetPasswordSchema = yup.object({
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
});