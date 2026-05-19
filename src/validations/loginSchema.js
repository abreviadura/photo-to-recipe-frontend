import * as yup from "yup";

export const loginSchema = yup.object({
  email: yup
    .string()
    .trim()
    .required("Введіть email")
    .email("Некоректний email"),
  password: yup
    .string()
    .trim()
    .required("Введіть пароль")
    .min(6, "Пароль має містити щонайменше 6 символів"),
});