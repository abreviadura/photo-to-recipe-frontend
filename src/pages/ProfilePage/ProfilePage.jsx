import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import EditRecipeModal from "../../components/EditRecipeModal/EditRecipeModal";
import { ProfileRecipesSkeleton } from "../../components/Skeletons/Skeletons";

import { selectIsLoggedIn } from "../../redux/auth/selectors";
import {
  deleteRecipe,
  fetchMyRecipes,
  updateRecipe,
} from "../../redux/recipes/operations";
import {
  selectMyRecipes,
  selectMyRecipesLoading,
} from "../../redux/recipes/selectors";

import s from "./ProfilePage.module.css";

export default function ProfilePage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isLoggedIn = useSelector(selectIsLoggedIn);
  const myRecipes = useSelector(selectMyRecipes);
  const loading = useSelector(selectMyRecipesLoading);

  const [editing, setEditing] = useState(null);

  useEffect(() => {
    if (!isLoggedIn) {
      navigate("/", { replace: true });
      return;
    }
    dispatch(fetchMyRecipes({ page: 1, limit: 50 }));
  }, [dispatch, isLoggedIn, navigate]);

  const handleTogglePublish = async (recipe) => {
    const result = await dispatch(
      updateRecipe({
        id: recipe._id,
        payload: { isPublished: !recipe.isPublished },
      })
    );

    if (updateRecipe.rejected.match(result)) {
      toast.error(result.payload || "Помилка");
      return;
    }
    toast.success(
      recipe.isPublished ? "Знято з публікації" : "Опубліковано"
    );
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Видалити цей рецепт?")) return;

    const result = await dispatch(deleteRecipe(id));

    if (deleteRecipe.rejected.match(result)) {
      toast.error(result.payload || "Помилка видалення");
      return;
    }
    toast.success("Видалено");
  };

  if (!isLoggedIn) {
    return null;
  }

  return (
    <>
      <Header />

      <section className={s.page}>
        <div className={s.container}>
          <h1 className={s.title}>Мої рецепти</h1>
          <p className={s.subtitle}>
            Керуйте чернетками та опублікованими рецептами.
          </p>

          {loading ? (
            <ProfileRecipesSkeleton count={4} />
          ) : myRecipes.length === 0 ? (
            <p className={s.empty}>
              Поки немає рецептів. Додайте фото через кнопку «Додати рецепт».
            </p>
          ) : (
            <ul className={s.list}>
              {myRecipes.map((recipe) => (
                <li key={recipe._id} className={s.card}>
                  <div className={s.cardMain}>
                    <img
                      src={recipe.image}
                      alt=""
                      className={s.thumb}
                      loading="lazy"
                    />
                    <div>
                      <h2 className={s.cardTitle}>{recipe.title}</h2>
                      <p className={s.slug}>
                        /recipe/{recipe.slug}
                      </p>
                      <span
                        className={
                          recipe.isPublished ? s.badgeOn : s.badgeOff
                        }
                      >
                        {recipe.isPublished
                          ? "Опубліковано"
                          : "Чернетка"}
                      </span>
                    </div>
                  </div>

                  <div className={s.actions}>
                    <Link
                      to={`/recipe/${recipe.slug}`}
                      className={s.linkBtn}
                    >
                      Переглянути
                    </Link>
                    <button
                      type="button"
                      className={s.btn}
                      onClick={() => setEditing(recipe)}
                    >
                      Редагувати
                    </button>
                    <button
                      type="button"
                      className={s.btn}
                      onClick={() => handleTogglePublish(recipe)}
                    >
                      {recipe.isPublished
                        ? "Зняти з публікації"
                        : "Опублікувати"}
                    </button>
                    <button
                      type="button"
                      className={s.btnDanger}
                      onClick={() => handleDelete(recipe._id)}
                    >
                      Видалити
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <Footer />

      {editing && (
        <EditRecipeModal
          key={editing._id}
          recipe={editing}
          onClose={() => setEditing(null)}
        />
      )}
    </>
  );
}
