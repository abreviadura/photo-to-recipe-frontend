import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";

import Header from "../../components/Header/Header";
import DishCard from "../../components/DishCard/DishCard";
import CategoryRecipesSection from "../../components/CategoryRecipesSection/CategoryRecipesSection";
import RecommendedCategories from "../../components/RecommendedCategories/RecommendedCategories";
import Footer from "../../components/Footer/Footer";
import { FeaturedRecipeSkeleton } from "../../components/Skeletons/Skeletons";

import { fetchRecipesByCategory } from "../../redux/recipes/operations";
import {
  selectRecipes,
  selectRecipesLoading,
  selectRecipesError,
} from "../../redux/recipes/selectors";

import s from "./CategoryPage.module.css";

const categoryTitles = {
  salads: "Салатики",
  "first-courses": "Перші страви",
  bakery: "Випічка",
  desserts: "Десерти",
  drinks: "Напої",
  breakfasts: "Сніданки",
  "main-courses": "Основні страви",
  snacks: "Закуски",
  "side-dishes": "Гарніри",
  sauces: "Соуси",
  vegetarian: "Вегетаріанські",
  "holiday-dishes": "Святкові страви",
};

export default function CategoryPage() {
  const { slug } = useParams();
  const dispatch = useDispatch();

  const recipes = useSelector(selectRecipes);
  const isLoading = useSelector(selectRecipesLoading);
  const error = useSelector(selectRecipesError);

  useEffect(() => {
    if (!slug) return;

    dispatch(
      fetchRecipesByCategory({
        category: slug,
        page: 1,
        limit: 10,
      })
    );
  }, [dispatch, slug]);

const featuredRecipe = recipes?.[0]
  ? {
      ...recipes[0],
      time: recipes[0].cookingTime,
      ingredients: Array.isArray(recipes[0].ingredients)
        ? `${recipes[0].ingredients
            .slice(0, 8)
            .map((item) => item.split("—")[0].trim())
            .join(" • ")}...`
        : recipes[0].ingredients,
    }
  : null;
  return (
    <section>
      <Header />

      <h1 className={s.title}>
        {categoryTitles[slug] || "Категорія не знайдена"}
      </h1>
      <p className={s.subtitle}>Найпопулярніші рецепти</p>

      {error && <p className={s.message}>Не вдалося завантажити рецепти</p>}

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