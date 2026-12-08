import PageHero from '@/components/PageHero';
import { heroes, people } from '@/data/people';
import styles from './page.module.css';

export const metadata = { title: 'Люди' };

export default function LyudyPage() {
  return (
    <>
      <PageHero
        eyebrow="Люди"
        title="Відомі люди Буковини"
        text="Письменники, поети, композитори, краєзнавці й науковці, пов'язані з Грубною, Сокирянщиною та Буковиною."
      />

      <section className="section section--white after-hero">
        <div className="container">
          <div className="grid-cards">
            {people.map((p) => (
              <article key={p.name} className={styles.person}>
                <img src={p.img} alt={p.name} loading="lazy" />
                <div className={styles.personText}>
                  <h3>{p.name}</h3>
                  <p className={styles.role}>{p.role}</p>
                  <p className={styles.motto}>{p.motto}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--night reveal">
        <div className="container stack">
          <div className={styles.gloryHead}>
            <div className="eyebrow eyebrow--light">Алея Слави</div>
            <div className={styles.gloryRow}>
              <h2 className="h2">Вічна слава Героям</h2>
              <p>
                У листопаді 2025 року в Грубній відкрили Алею Слави полеглим захисникам. На меморіалі увічнили імена чотирьох односельців, які віддали життя, захищаючи Україну. Будьмо гідними пам&apos;яті полеглих.
              </p>
            </div>
          </div>
          <div className={styles.heroes}>
            {heroes.map((h) => (
              <article key={h.name} className={styles.hero}>
                <img src={h.img} alt={h.name} loading="lazy" />
                <h3>{h.name}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
