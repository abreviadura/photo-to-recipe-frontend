import Header from "../../components/Header/Header";
import s from "./ErrorPage.module.css";

export default function ErrorPage() {
  
  return (
    <section className={s.page}>
      <div className={s.container}>
        <Header />
          <h2 className={s.notFound}>Page not found!</h2>
          <p className={s.return}>Please return to the home page</p>
      </div>
    </section>
  );
}