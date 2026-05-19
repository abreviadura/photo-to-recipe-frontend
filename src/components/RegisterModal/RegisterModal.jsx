import { X } from "phosphor-react";
import { useCallback, useEffect, useState } from "react";
import { registerSchema } from "../../validations/registerSchema";
import s from "./RegisterModal.module.css";

const initialState = {
  name: "",
  email: "",
  password: "",
};

export default function RegisterModal({
  isOpen,
  onClose,
  onSwitchToLogin,
  onSubmit,
}) {
  const [formData, setFormData] = useState(initialState);
  const [errors, setErrors] = useState({});

  const resetForm = useCallback(() => {
    setFormData(initialState);
    setErrors({});
  }, []);

  const handleClose = useCallback(() => {
    resetForm();
    onClose();
  }, [onClose, resetForm]);

  const handleSwitch = () => {
    resetForm();
    onSwitchToLogin();
  };

  useEffect(() => {
    if (!isOpen) return;

    const handleEsc = (event) => {
      if (event.key === "Escape") {
        handleClose();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleEsc);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEsc);
    };
  }, [isOpen, handleClose]);

  if (!isOpen) return null;

  const validate = async () => {
    try {
      await registerSchema.validate(formData, { abortEarly: false });
      setErrors({});
      return true;
    } catch (error) {
      const formattedErrors = {};

      error.inner.forEach((item) => {
        if (!formattedErrors[item.path]) {
          formattedErrors[item.path] = item.message;
        }
      });

      setErrors(formattedErrors);
      return false;
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const isValid = await validate();
    if (!isValid) return;

    if (onSubmit) {
      await onSubmit(formData, setErrors, resetForm);
    }
  };

  const handleOverlayClick = (event) => {
    if (event.target === event.currentTarget) {
      handleClose();
    }
  };

  return (
    <div className={s.overlay} onClick={handleOverlayClick}>
      <div className={s.modal}>
         <button type="button" className={s.closeBtn} onClick={handleClose}>
          <X size={20} weight="bold" />
        </button>

        <h2 className={s.title}>Вітаємо! 😊</h2>

        <p className={s.text}>
          Маєте аккаунт?{" "}
          <button type="button" className={s.switchBtn} onClick={handleSwitch}>
            Увійти в аккаунт
          </button>
        </p>

        <form className={s.form} onSubmit={handleSubmit} noValidate>
          <div className={s.fieldWrapper}>
            <input
              type="text"
              name="name"
              placeholder="Ім'я*"
              value={formData.name}
              onChange={handleChange}
              className={`${s.input} ${errors.name ? s.inputError : ""}`}
            />
            {errors.name && <p className={s.errorText}>{errors.name}</p>}
          </div>

          <div className={s.fieldWrapper}>
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className={`${s.input} ${errors.email ? s.inputError : ""}`}
            />
            {errors.email && <p className={s.errorText}>{errors.email}</p>}
          </div>

          <div className={s.fieldWrapper}>
            <input
              type="password"
              name="password"
              placeholder="Пароль"
              value={formData.password}
              onChange={handleChange}
              className={`${s.input} ${errors.password ? s.inputError : ""}`}
            />
            {errors.password && (
              <p className={s.errorText}>{errors.password}</p>
            )}
          </div>

          <button type="submit" className={s.submitBtn}>
            Реєстрація
          </button>
        </form>
      </div>
    </div>
  );
}