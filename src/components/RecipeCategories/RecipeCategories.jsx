import { Link } from "react-router-dom";
import s from "./RecipeCategories.module.css";

const categories = [
  {
    id: 1,
    title: "Перші страви",
    slug: "first-courses",
    image:
      "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 2,
    title: "Салатики",
    slug: "salads",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    title: "Випічка",
    slug: "bakery",
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 4,
    title: "Напої",
    slug: "drinks",
    image:
      "https://images.unsplash.com/photo-1622597467836-f3285f2131b8?auto=format&fit=crop&w=800&q=80",
  },
];

export default function RecipeCategories() {
  return (
    <section className={s.section}>
      <div className={s.container}>
        <h2 className={s.title}>Категорії рецептів</h2>

        <ul className={s.list}>
          {categories.map(({ id, title, image, slug }) => (
            <li key={id} className={s.item}>
              <Link to={`/category/${slug}`} className={s.card}>
                <img src={image} alt={title} className={s.image} />
                <div className={s.overlay}></div>
                <p className={s.label}>{title}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}