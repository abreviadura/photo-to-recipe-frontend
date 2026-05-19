import s from "./Loader.module.css";

export default function Loader() {
  return (
    <div className={s.wrap} aria-hidden="true">
      <div className={s.card}>
        <span className={s.lineLg} />
        <span className={s.lineMd} />
        <div className={s.row}>
          <span className={s.dot} />
          <span className={s.dot} />
          <span className={s.dot} />
        </div>
      </div>
    </div>
  );
}
