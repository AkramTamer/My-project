import * as yup from "yup";

const passwordReg = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s]).{8,}$/;

export const resetPasswordSchema = yup.object({
  newPassword: yup
    .string()
    .trim()
    .required("New password is required")
    .matches(
      passwordReg,
      "Password must be at least 8 characters and include uppercase, lowercase, a number, and a special character"
    ),
  newConfirmPassword: yup
    .string()
    .trim()
    .required("Please confirm your password")
    .oneOf([yup.ref("newPassword")], "Passwords must match"),
});
