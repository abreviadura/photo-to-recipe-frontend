import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import Header from "../../components/Header/Header";
import DishCard from "../../components/DishCard/DishCard";
import RecipeCategories from "../../components/RecipeCategories/RecipeCategories";
import AboutUs from "../../components/AboutUs/AboutUs";
import Footer from "../../components/Footer/Footer";
import { FeaturedRecipeSkeleton } from "../../components/Skeletons/Skeletons";

import { fetchRecipesByCategory } from "../../redux/recipes/operations";
import {
  selectRecipes,
  selectRecipesError,
  selectRecipesLoading,
} from "../../redux/recipes/selectors";

import s from "./HomePage.module.css";

const formatFeaturedIngredients = (ingredients) => {
  if (!Array.isArray(ingredients)) return "";

  const visible = ingredients
    .slice(0, 8)
    .map((item) => item.split("—")[0].trim())
    .join(" • ");

  return ingredients.length > 8 ? `${visible}...` : visible;
};

export default function HomePage() {
  const dispatch = useDispatch();

  const recipes = useSelector(selectRecipes);
  const isLoading = useSelector(selectRecipesLoading);
  const error = useSelector(selectRecipesError);

  useEffect(() => {
    dispatch(
      fetchRecipesByCategory({
        category: "first-courses",
        page: 1,
        limit: 10,
      })
    );
  }, [dispatch]);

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

      {isLoading ? (
        <FeaturedRecipeSkeleton />
      ) : (
        !error && featuredRecipe && <DishCard dish={featuredRecipe} />
      )}

      <RecipeCategories />
      <AboutUs />
      <Footer />
    </section>
  );
}