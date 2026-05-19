import { lazy, Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { refresh, token } from "./redux/auth/operations";
import { selectToken } from "./redux/auth/selectors";
import Loader from "./components/Loader/Loader";
import ErrorPage from "./pages/ErrorPage/ErrorPage";
import CategoriesPage from "./pages/CategoriesPage/CategoriesPage";
import CategoryPage from "./pages/CategoryPage/CategoryPage";
import DetailsPage from "./pages/DetailsPage/DetailsPage";

const HomePage = lazy(() => import("./pages/HomePage/HomePage"));
const ProfilePage = lazy(() => import("./pages/ProfilePage/ProfilePage"));
const AuthorPage = lazy(() => import("./pages/AuthorPage/AuthorPage"));

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname]);

  return null;
}

export default function App() {
  const dispatch = useDispatch();
  const accessToken = useSelector(selectToken);

  useEffect(() => {
    if (accessToken) {
      token.set(accessToken);
    }
  }, [accessToken]);

  useEffect(() => {
    dispatch(refresh());
  }, [dispatch]);
  
  return (
    <main>
      <ScrollToTop />
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/category/:slug" element={<CategoryPage />} />
          <Route path="/author/:authorId" element={<AuthorPage />} />
          <Route path="/recipe/:recipeSlug" element={<DetailsPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="*" element={<ErrorPage />} />
        </Routes>
      </Suspense>
    </main>
  );
}
