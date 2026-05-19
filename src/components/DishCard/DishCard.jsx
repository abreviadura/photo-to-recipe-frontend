import { Clock } from "phosphor-react";
import { Link } from "react-router-dom";
import s from "./DishCard.module.css";

const DishCard = ({ dish }) => {
  if (!dish) return null;

  return (
    <div className={s.card}>
      <h2 className={s.title}>Страва дня!</h2>
      <p className={s.subtitle}>Можливо варто спробувати!</p>

      <div className={s.flexContainer}>
        <img
          src={dish.image}
          alt={dish.title}
          className={s.image}
        />

        <div className={s.content}>
          <h3 className={s.dishName}>{dish.title}</h3>
          <p className={s.ingredients}>{dish.ingredients}</p>

          <div className={s.footer}>
            <span className={s.timer}>
              {dish.time} <Clock size={24} />
            </span>

            <Link to={`/recipe/${dish.slug}`} className={s.details}>
              Деталі
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DishCard;