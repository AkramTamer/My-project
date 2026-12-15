import * as yup from "yup";

export const loginSchema = yup.object({
  
  email: yup.string().trim().email("Invalid email address").required("Please Email is required"),
  password: yup.string().trim().required(
    "Password is required",
    )
});
