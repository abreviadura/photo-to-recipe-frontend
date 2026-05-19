import * as yup from "yup";

export const registerSchema = yup.object({
  name: yup
    .string()
    .trim()
    .required("Введіть ім'я")
    .min(2, "Ім'я має містити щонайменше 2 символи")
    .max(30, "Ім'я має містити не більше 30 символів"),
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