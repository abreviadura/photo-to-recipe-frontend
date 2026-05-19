import { Link, useParams } from "react-router-dom";
import s from "./RecommendedCategories.module.css";

const allCategories = [
  {
    id: 1,
    title: "Салатики",
    slug: "salads",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 2,
    title: "Перші страви",
    slug: "first-courses",
    image:
      "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 3,
    title: "Випічка",
    slug: "bakery",
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 4,
    title: "Десерти",
    slug: "desserts",
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 5,
    title: "Напої",
    slug: "drinks",
    image:
      "https://images.unsplash.com/photo-1622597467836-f3285f2131b8?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 6,
    title: "Сніданки",
    slug: "breakfasts",
    image:
      "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 7,
    title: "Основні страви",
    slug: "main-courses",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 8,
    title: "Закуски",
    slug: "snacks",
    image:
      "https://images.unsplash.com/photo-1541014741259-de529411b96a?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 9,
    title: "Гарніри",
    slug: "side-dishes",
    image:
      "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 10,
    title: "Соуси",
    slug: "sauces",
    image:
      "https://images.unsplash.com/photo-1472476443507-c7a5948772fc?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 11,
    title: "Вегетаріанські",
    slug: "vegetarian",
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 12,
    title: "Святкові страви",
    slug: "holiday-dishes",
    image:
      "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=1200&q=80",
  },
];

export default function RecommendedCategories() {
  const { slug } = useParams();

  const recommendedCategories = allCategories
    .filter((category) => category.slug !== slug)
    .slice(0, 3);

  return (
    <section className={s.section}>
      <div className={s.header}>
        <h2 className={s.title}>Рекомендуємо подивитися!</h2>

        <Link to="/categories" className={s.viewAll}>
          Дивитись всі
        </Link>
      </div>

      <ul className={s.list}>
        {recommendedCategories.map(({ id, title, slug, image }) => (
          <li key={id} className={s.item}>
            <Link to={`/category/${slug}`} className={s.card}>
              <img src={image} alt={title} className={s.image} />
              <div className={s.overlay} />
              <p className={s.label}>{title}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}