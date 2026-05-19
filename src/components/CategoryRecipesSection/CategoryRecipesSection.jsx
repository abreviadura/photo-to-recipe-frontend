import { Clock } from "phosphor-react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  selectRecipes,
  selectRecipesLoading,
  selectRecipesError,
} from "../../redux/recipes/selectors";
import { RecipeListSkeleton } from "../Skeletons/Skeletons";
import s from "./CategoryRecipesSection.module.css";

const formatIngredients = (ingredients) => {
  if (!Array.isArray(ingredients)) return "";

  return ingredients
    .slice(0, 8)
    .map((item) => item.split("—")[0].trim())
    .join(" • ");
};

export default function CategoryRecipesSection() {
  const recipes = useSelector(selectRecipes);
  const isLoading = useSelector(selectRecipesLoading);
  const error = useSelector(selectRecipesError);

  if (isLoading) {
    return <RecipeListSkeleton count={4} />;
  }

  if (error) {
    return (
      <section className={s.section}>
        <p className={s.empty}>Не вдалося завантажити рецепти.</p>
      </section>
    );
  }

  if (!recipes.length) {
    return (
      <section className={s.section}>
        <p className={s.empty}>Для цієї категорії рецептів поки немає.</p>
      </section>
    );
  }

  return (
    <section className={s.section}>
      <ul className={s.list}>
        {recipes.map((recipe) => (
          <li key={recipe._id} className={s.item}>
            <img src={recipe.image} alt={recipe.title} className={s.image} />

            <div className={s.content}>
              <h3 className={s.dishName}>{recipe.title}</h3>

              <p className={s.ingredients}>
                {formatIngredients(recipe.ingredients)}
                {recipe.ingredients?.length > 8 ? "..." : ""}
              </p>

              {recipe.owner?._id && recipe.owner?.name && (
                <Link
                  to={`/author/${recipe.owner._id}`}
                  className={s.authorLink}
                >
                  Рецепти автора: {recipe.owner.name}
                </Link>
              )}

              <div className={s.footer}>
                <span className={s.timer}>
                  {recipe.cookingTime}
                  <Clock size={24} />
                </span>

                <Link to={`/recipe/${recipe.slug}`} className={s.details}>
                  Деталі
                </Link>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}