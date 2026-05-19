import { X, UploadSimple } from "phosphor-react";
import { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { createRecipeFromImage } from "../../redux/recipes/operations";
import { selectSavingFromImage } from "../../redux/recipes/selectors";

import s from "./CreateRecipeModal.module.css";

const initialState = {
  image: null,
};

export default function CreateRecipeModal({ isOpen, onClose }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const saving = useSelector(selectSavingFromImage);

  const [formData, setFormData] = useState(initialState);

  const resetForm = useCallback(() => {
    setFormData(initialState);
  }, []);

  const handleClose = useCallback(() => {
    if (saving) return;
    resetForm();
    onClose();
  }, [onClose, resetForm, saving]);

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

  const handleOverlayClick = (event) => {
    if (event.target === event.currentTarget) {
      handleClose();
    }
  };

  const handleChange = (event) => {
    const { name, files } = event.target;

    if (name === "image") {
      setFormData((prev) => ({
        ...prev,
        image: files?.[0] || null,
      }));
      return;
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!formData.image) {
      toast.error("Оберіть фото страви");
      return;
    }

    const result = await dispatch(createRecipeFromImage(formData.image));

    if (createRecipeFromImage.rejected.match(result)) {
      toast.error(result.payload || "Не вдалося згенерувати рецепт");
      return;
    }

    toast.success("Рецепт створено");
    resetForm();
    onClose();
    navigate("/profile");
  };

  return (
    <div className={s.overlay} onClick={handleOverlayClick}>
      <div className={s.modal}>
        <button
          type="button"
          className={s.closeBtn}
          onClick={handleClose}
          disabled={saving}
        >
          <X size={22} weight="bold" />
        </button>

        <h2 className={s.title}>Створити рецепт з фото</h2>
        <p className={s.hint}>
          Завантажте фото — текст рецепта та слаг згенеруються автоматично (OpenAI).
        </p>

        <form className={s.form} onSubmit={handleSubmit}>
          <label className={s.uploadBox}>
            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={handleChange}
              className={s.fileInput}
              disabled={saving}
            />

            <div className={s.uploadContent}>
              <UploadSimple size={33} weight="regular" />
              {formData.image && (
                <p className={s.fileName}>{formData.image.name}</p>
              )}
            </div>
          </label>

          <button type="submit" className={s.submitBtn} disabled={saving}>
            {saving ? "Генерація…" : "Створити"}
          </button>
        </form>
      </div>
    </div>
  );
}
