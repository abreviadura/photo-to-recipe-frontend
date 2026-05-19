import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";

import { logIn, logOut, register } from "../../redux/auth/operations";
import {
  selectDisplayName,
  selectIsLoggedIn,
} from "../../redux/auth/selectors";

import RegisterModal from "../RegisterModal/RegisterModal";
import LoginModal from "../LoginModal/LoginModal";
import CreateRecipeModal from "../CreateRecipeModal/CreateRecipeModal";
import s from "./Header.module.css";

export default function Header() {
  const dispatch = useDispatch();

  const isLoggedIn = useSelector(selectIsLoggedIn);
  const displayName = useSelector(selectDisplayName);

  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isCreateRecipeOpen, setIsCreateRecipeOpen] = useState(false);

  const handleRegisterSubmit = async (data, setErrors, resetForm) => {
    const resultAction = await dispatch(register(data));

    if (register.rejected.match(resultAction)) {
      setErrors({
        name: "Неправильні дані!",
        email: "Неправильні дані!",
        password: "Неправильні дані!",
      });

      toast.error(resultAction.payload || "Помилка реєстрації");
      return;
    }

    toast.success("Реєстрація успішна");
    resetForm();
    setIsRegisterOpen(false);
  };

  const handleLoginSubmit = async (data, setErrors, resetForm) => {
    const resultAction = await dispatch(logIn(data));

    if (logIn.rejected.match(resultAction)) {
      setErrors({
        email: "Неправильні дані!",
        password: "Неправильні дані!",
      });

      toast.error(resultAction.payload || "Помилка входу");
      return;
    }

    toast.success("Вхід успішний");
    resetForm();
    setIsLoginOpen(false);
  };

  const handleLogout = async () => {
    const resultAction = await dispatch(logOut());

    if (logOut.rejected.match(resultAction)) {
      toast.error(resultAction.payload || "Помилка виходу");
      return;
    }

    toast.success("Ви вийшли з акаунта");
  };

  const handleAddRecipeClick = () => {
    if (!isLoggedIn) {
      setIsLoginOpen(true);
      return;
    }

    setIsCreateRecipeOpen(true);
  };

  return (
    <>
      <header className={s.header}>
        <div className={s.container}>
          <Link to="/" className={s.logo}>
            <img src="/icons/logo.svg" alt="logo" />
          </Link>

          <nav className={s.nav}>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? `${s.link} ${s.active}` : s.link
              }
            >
              Головна сторінка
            </NavLink>

            <NavLink
              to="/categories"
              className={({ isActive }) =>
                isActive ? `${s.link} ${s.active}` : s.link
              }
            >
              Категорії
            </NavLink>
          </nav>

          <div className={s.actions}>
            {!isLoggedIn ? (
              <button
                type="button"
                className={s.login}
                onClick={() => setIsLoginOpen(true)}
              >
                Увійти
              </button>
            ) : (
              <div className={s.userBlock}>
                <NavLink
                  to="/profile"
                  className={({ isActive }) =>
                    isActive ? `${s.profileLink} ${s.profileLinkActive}` : s.profileLink
                  }
                >
                  Профіль
                </NavLink>
                <span className={s.userName}>{displayName}</span>
                <button
                  type="button"
                  className={s.login}
                  onClick={handleLogout}
                >
                  Вийти
                </button>
              </div>
            )}

            <button
              type="button"
              className={s.addBtn}
              onClick={handleAddRecipeClick}
            >
              Додати рецепт
            </button>
          </div>
        </div>
      </header>

      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onSwitchToRegister={() => {
          setIsLoginOpen(false);
          setIsRegisterOpen(true);
        }}
        onSubmit={handleLoginSubmit}
      />

      <RegisterModal
        isOpen={isRegisterOpen}
        onClose={() => setIsRegisterOpen(false)}
        onSwitchToLogin={() => {
          setIsRegisterOpen(false);
          setIsLoginOpen(true);
        }}
        onSubmit={handleRegisterSubmit}
      />

      <CreateRecipeModal
        isOpen={isCreateRecipeOpen}
        onClose={() => setIsCreateRecipeOpen(false)}
      />
    </>
  );
}