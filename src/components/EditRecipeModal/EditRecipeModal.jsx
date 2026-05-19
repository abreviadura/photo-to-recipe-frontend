import { X } from "phosphor-react";
import { useCallback, useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";

import { RECIPE_CATEGORIES } from "../../constants/recipeCategories";
import { updateRecipe } from "../../redux/recipes/operations";

import s from "./EditRecipeModal.module.css";

function buildForm(recipe) {
  return {
    title: recipe.title ?? "",
    shortDescription: recipe.shortDescription ?? "",
    ingredientsText: Array.isArray(recipe.ingredients)
      ? recipe.ingredients.join("\n")
      : "",
    stepsText: Array.isArray(recipe.steps) ? recipe.steps.join("\n") : "",
    category: recipe.category ?? "main-courses",
    cookingTime: recipe.cookingTime ?? "",
  };
}

export default function EditRecipeModal({ recipe, onClose }) {
  const dispatch = useDispatch();
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(() => buildForm(recipe));

  const handleClose = useCallback(() => {
    if (!saving) onClose();
  }, [onClose, saving]);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") handleClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleEsc);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEsc);
    };
  }, [handleClose]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ingredients = form.ingredientsText
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);
    const steps = form.stepsText
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);

    if (ingredients.length === 0 || steps.length === 0) {
      toast.error("Додайте інгредієнти та кроки (по одному на рядок)");
      return;
    }

    setSaving(true);
    const result = await dispatch(
      updateRecipe({
        id: recipe._id,
        payload: {
          title: form.title,
          shortDescription: form.shortDescription,
          ingredients,
          steps,
          category: form.category,
          cookingTime: form.cookingTime,
        },
      })
    );

    setSaving(false);

    if (updateRecipe.rejected.match(result)) {
      toast.error(result.payload || "Не вдалося зберегти");
      return;
    }

    toast.success("Збережено");
    onClose();
  };

  return (
    <div className={s.overlay} onClick={(e) => e.target === e.currentTarget && handleClose()}>
      <div className={s.modal}>
        <button type="button" className={s.closeBtn} onClick={handleClose} disabled={saving}>
          <X size={22} weight="bold" />
        </button>

        <h2 className={s.title}>Редагувати рецепт</h2>

        <form className={s.form} onSubmit={handleSubmit}>
          <label className={s.label}>
            Назва
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              className={s.input}
              required
            />
          </label>

          <label className={s.label}>
            Короткий опис
            <textarea
              name="shortDescription"
              value={form.shortDescription}
              onChange={handleChange}
              className={s.textarea}
              rows={3}
              required
            />
          </label>

          <label className={s.label}>
            Інгредієнти (кожен з нового рядка)
            <textarea
              name="ingredientsText"
              value={form.ingredientsText}
              onChange={handleChange}
              className={s.textarea}
              rows={6}
              required
            />
          </label>

          <label className={s.label}>
            Кроки (кожен з нового рядка)
            <textarea
              name="stepsText"
              value={form.stepsText}
              onChange={handleChange}
              className={s.textarea}
              rows={8}
              required
            />
          </label>

          <label className={s.label}>
            Категорія
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className={s.input}
            >
              {RECIPE_CATEGORIES.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </label>

          <label className={s.label}>
            Час приготування
            <input
              name="cookingTime"
              value={form.cookingTime}
              onChange={handleChange}
              className={s.input}
              required
            />
          </label>

          <button type="submit" className={s.submitBtn} disabled={saving}>
            {saving ? "Збереження…" : "Зберегти"}
          </button>
        </form>
      </div>
    </div>
  );
}
