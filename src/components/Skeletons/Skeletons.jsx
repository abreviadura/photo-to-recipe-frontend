import s from "./Skeletons.module.css";

function SkeletonBlock({ className = "" }) {
  return <span className={`${s.skeleton} ${className}`.trim()} aria-hidden="true" />;
}

export function FeaturedRecipeSkeleton() {
  return (
    <section className={s.featuredWrap} aria-hidden="true">
      <div className={s.featuredCard}>
        <SkeletonBlock className={s.heading} />
        <SkeletonBlock className={s.subheading} />
        <div className={s.featuredInner}>
          <SkeletonBlock className={s.featuredImage} />
          <div className={s.featuredContent}>
            <SkeletonBlock className={s.titleWide} />
            <SkeletonBlock className={s.textLine} />
            <SkeletonBlock className={s.textLineShort} />
            <div className={s.featuredFooter}>
              <SkeletonBlock className={s.pill} />
              <SkeletonBlock className={s.button} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function RecipeListSkeleton({ count = 4 }) {
  return (
    <section className={s.listSection} aria-hidden="true">
      <ul className={s.list}>
        {Array.from({ length: count }).map((_, index) => (
          <li key={index} className={s.listItem}>
            <SkeletonBlock className={s.listImage} />
            <div className={s.listContent}>
              <SkeletonBlock className={s.listTitle} />
              <SkeletonBlock className={s.textLine} />
              <SkeletonBlock className={s.textLineShort} />
              <div className={s.listFooter}>
                <SkeletonBlock className={s.smallPill} />
                <SkeletonBlock className={s.smallButton} />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function RecipeDetailsSkeleton() {
  return (
    <main className={s.detailsMain} aria-hidden="true">
      <div className={s.detailsHero}>
        <SkeletonBlock className={s.detailsImage} />
        <SkeletonBlock className={s.detailsTitle} />
        <SkeletonBlock className={s.detailsText} />
        <SkeletonBlock className={s.detailsTextShort} />
      </div>

      <div className={s.detailsGrid}>
        <aside className={s.ingredientsCard}>
          <SkeletonBlock className={s.cardHeading} />
          <div className={s.ingredientsList}>
            {Array.from({ length: 6 }).map((_, index) => (
              <SkeletonBlock key={index} className={s.ingredientLine} />
            ))}
          </div>
        </aside>

        <div className={s.stepsCard}>
          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className={s.stepRow}>
              <SkeletonBlock className={s.stepBadge} />
              <div className={s.stepTextWrap}>
                <SkeletonBlock className={s.textLine} />
                <SkeletonBlock className={s.textLineShort} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

export function ProfileRecipesSkeleton({ count = 4 }) {
  return (
    <div className={s.profileList} aria-hidden="true">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className={s.profileCard}>
          <div className={s.profileMain}>
            <SkeletonBlock className={s.profileThumb} />
            <div className={s.profileText}>
              <SkeletonBlock className={s.profileTitle} />
              <SkeletonBlock className={s.profileSlug} />
              <SkeletonBlock className={s.smallPill} />
            </div>
          </div>
          <div className={s.profileActions}>
            <SkeletonBlock className={s.smallButton} />
            <SkeletonBlock className={s.smallButton} />
            <SkeletonBlock className={s.smallButton} />
          </div>
        </div>
      ))}
    </div>
  );
}
