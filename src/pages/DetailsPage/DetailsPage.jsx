import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";

import Header from "../../components/Header/Header";
import RecommendedCategories from "../../components/RecommendedCategories/RecommendedCategories";
import Footer from "../../components/Footer/Footer";
import { RecipeDetailsSkeleton } from "../../components/Skeletons/Skeletons";

import { fetchRecipeBySlug } from "../../redux/recipes/operations";
import {
  selectCurrentRecipe,
  selectRecipesError,
  selectRecipesLoading,
} from "../../redux/recipes/selectors";
import { clearCurrentRecipe } from "../../redux/recipes/slice";

import s from "./DetailsPage.module.css";

export default function DetailsPage() {
  const { recipeSlug } = useParams();
  const dispatch = useDispatch();

  const recipe = useSelector(selectCurrentRecipe);
  const isLoading = useSelector(selectRecipesLoading);
  const error = useSelector(selectRecipesError);

  useEffect(() => {
    if (!recipeSlug) return;

    dispatch(fetchRecipeBySlug(recipeSlug));

    return () => {
      dispatch(clearCurrentRecipe());
    };
  }, [dispatch, recipeSlug]);

  if (isLoading) {
    return (
      <section className={s.page}>
        <Header />
        <RecipeDetailsSkeleton />
        <RecommendedCategories />
        <Footer />
      </section>
    );
  }

  if (error || !recipe) {
    return (
      <section className={s.page}>
        <Header />
        <main className={s.main}>
          <div className={s.notFoundSection}>
            <p className={s.notFoundText}>Такого рецепта поки немає.</p>
          </div>
        </main>
        <RecommendedCategories />
        <Footer />
      </section>
    );
  }

  return (
    <section className={s.page}>
      <Header />

      <main className={s.main}>
        <div className={s.container}>
          <img
            src={recipe.image}
            alt={recipe.title}
            className={s.image}
          />

          <h2 className={s.title}>{recipe.title}</h2>

          <p className={s.description}>{recipe.shortDescription}</p>
        </div>

        <div className={s.content}>
          <aside className={s.ingredientsCard}>
            <h3 className={s.ingredientsTitle}>Інгредієнти</h3>

            <ul className={s.ingredientsList}>
              {recipe.ingredients?.map((ingredient, index) => (
                <li key={index} className={s.ingredientsItem}>
                  {ingredient}
                </li>
              ))}
            </ul>
          </aside>

          <ul className={s.stepsList}>
            {recipe.steps?.map((step, index) => (
              <li key={index} className={s.stepsItem}>
                <span className={s.stepNumber}>{index + 1}</span>
                <p className={s.stepText}>{step}</p>
              </li>
            ))}
          </ul>
        </div>
      </main>

      <RecommendedCategories />
      <Footer />
    </section>
  );
}