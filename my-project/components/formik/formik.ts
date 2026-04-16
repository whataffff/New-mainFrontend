
import * as Yup from "yup";

export const contactSchema = Yup.object().shape({
  name: Yup.string()
    .min(2, "Минимум 2 символа")
    .max(100, "Максимум 100 символов")
    .required("Укажите имя"),
  phone: Yup.string()
    .matches(/^[\d\s+()-]{10,18}$/, "Введите корректный номер телефона")
    .required("Укажите телефон"),
  text: Yup.string().max(2000, "Максимум 2000 символов"),
  privacyAccepted: Yup.boolean().oneOf(
    [true],
    "Необходимо согласие с политикой конфиденциальности"
  ),
});

export const bottomSchema = Yup.object().shape({
  name: Yup.string()
    .min(2, "Минимум 2 символа")
    .max(100, "Максимум 100 символов")
    .required("Укажите имя"),
  phone: Yup.string()
    .matches(/^[\d\s+()-]{10,18}$/, "Введите корректный номер")
    .required("Укажите телефон"),
  privacyAccepted: Yup.boolean().oneOf(
    [true],
    "Необходимо согласие с политикой конфиденциальности"
  ),
});

