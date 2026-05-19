import { Link  } from "react-router-dom";
import s from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={s.footer}>
      <div className={s.container}>
        <Link to="/" className={s.logo}>
          <img src="/icons/logo.svg" alt="logo" />
        </Link>
        <section className={s.contactUs}>
          <p className={s.contact}>Зв'язатись з нами</p>
          <a className={s.contact} href="tel:+380898544539">+38 (089) 854 45 39</a>
        </section>
      </div>
    </footer>
  );
}