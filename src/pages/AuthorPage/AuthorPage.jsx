import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";

import Header from "../../components/Header/Header";
import DishCard from "../../components/DishCard/DishCard";
import CategoryRecipesSection from "../../components/CategoryRecipesSection/CategoryRecipesSection";
import RecommendedCategories from "../../components/RecommendedCategories/RecommendedCategories";
import Footer from "../../components/Footer/Footer";
import { FeaturedRecipeSkeleton } from "../../components/Skeletons/Skeletons";

import { fetchRecipesByAuthor } from "../../redux/recipes/operations";
import {
  selectRecipes,
  selectRecipesLoading,
  selectRecipesError,
} from "../../redux/recipes/selectors";

import s from "./AuthorPage.module.css";

function formatFeaturedIngredients(ingredients) {
  if (!Array.isArray(ingredients)) return "";

  const visible = ingredients
    .slice(0, 8)
    .map((item) => item.split("—")[0].trim())
    .join(" • ");

  return ingredients.length > 8 ? `${visible}...` : visible;
}

export default function AuthorPage() {
  const { authorId } = useParams();
  const dispatch = useDispatch();

  const recipes = useSelector(selectRecipes);
  const isLoading = useSelector(selectRecipesLoading);
  const error = useSelector(selectRecipesError);
  const [authorName, setAuthorName] = useState("автора");

  useEffect(() => {
    if (!authorId) return;

    dispatch(fetchRecipesByAuthor({ authorId, page: 1, limit: 10 }))
      .unwrap()
      .then((result) => {
        const nextName = result.author?.name?.trim();
        setAuthorName(nextName || "автора");
      })
      .catch(() => {
        setAuthorName("автора");
      });
  }, [authorId, dispatch]);

  const featuredRecipe = recipes?.[0]
    ? {
        ...recipes[0],
        time: recipes[0].cookingTime,
        ingredients: formatFeaturedIngredients(recipes[0].ingredients),
      }
    : null;

  return (
    <section className={s.page}>
      <Header />

      <h1 className={s.title}>Рецепти автора {authorName}</h1>
      <p className={s.subtitle}>Добірка опублікованих рецептів</p>

      {error && <p className={s.message}>Не вдалося завантажити рецепти автора</p>}

      <CategoryRecipesSection />
      {isLoading ? (
        <FeaturedRecipeSkeleton />
      ) : (
        !error && featuredRecipe && <DishCard dish={featuredRecipe} />
      )}

      <RecommendedCategories />
      <Footer />
    </section>
  );
}
