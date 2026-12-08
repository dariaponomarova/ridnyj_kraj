import PageHero from '@/components/PageHero';
import { routes } from '@/data/routes';
import styles from './page.module.css';

export const metadata = { title: 'Маршрути' };

export default function MarshrutyPage() {
  return (
    <>
      <PageHero
        eyebrow="Маршрути"
        title="Готові поїздки краєм"
        text="Три маршрути: від одного дня в місті до великої дороги через увесь край. Відстані й час орієнтовні, уточніть за навігатором."
        img="/img/car-hill.jpg"
        imgPosition="35% 65%"
      />

      <section className="section section--white after-hero">
        <div className="container stack">
          {routes.map((r, i) => (
            <article key={r.id} id={r.id} className={`reveal ${styles.route}`}>
              <div className={styles.routeImg}>
                <img src={r.img} alt={r.alt} loading="lazy" />
              </div>
              <div className={styles.routeBody}>
                <span className={styles.number}>Маршрут {i + 1}</span>
                <h2 className={styles.title}>{r.name}</h2>
                <div className={styles.facts}>
                  {r.facts.map((f) => (
                    <div key={f.label}>
                      <div className={styles.factValue}>{f.value}</div>
                      <div className={styles.factLabel}>{f.label}</div>
                    </div>
                  ))}
                </div>
                <ol className="stops">
                  {r.stops.map((stop) => <li key={stop}>{stop}</li>)}
                </ol>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
