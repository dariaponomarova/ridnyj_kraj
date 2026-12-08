import ContactForm from '@/components/ContactForm';
import { MailIcon, PhoneIcon, PinIcon } from '@/components/Icons';
import { site } from '@/data/site';
import styles from './page.module.css';

export const metadata = { title: 'Контакти' };

export default function KontaktyPage() {
  const contacts = [
    { icon: <MailIcon color="#2C6E6A" />, label: 'Пошта', value: site.email, href: `mailto:${site.email}` },
    { icon: <PhoneIcon color="#2C6E6A" />, label: 'Телефон', value: site.phone, href: site.phoneLink },
    { icon: <PinIcon color="#2C6E6A" />, label: 'Адреса', value: site.address },
  ];

  return (
    <>
      <section className={styles.top}>
        <div className={`container ${styles.inner}`}>
          <div className={styles.intro}>
            <div className="eyebrow">Контакти</div>
            <h1 className="h1">
              Поділіться своєю <span className={`hand ${styles.hand}`}>історією</span>
            </h1>
            <p className="lead">
              Маєте старі фото, сімейну історію чи знаєте гарне місце, якого тут немає? Напишіть, і ми додамо його на сайт.
            </p>
            <div className={styles.contacts}>
              {contacts.map((c) => (
                <div key={c.label} className={styles.contact}>
                  <span className={styles.contactIcon}>{c.icon}</span>
                  <span>
                    <span className={styles.contactLabel}>{c.label}</span>
                    <strong>{c.href ? <a href={c.href}>{c.value}</a> : c.value}</strong>
                  </span>
                </div>
              ))}
            </div>
          </div>
          <ContactForm />
        </div>
      </section>

      <section className={styles.farewell}>
        <img src="/img/dnister-bend.jpg" alt="Вигин Дністра в сутінках" />
        <div className={styles.farewellShade} />
        <div className={`container ${styles.farewellText}`}>До зустрічі над Дністром</div>
      </section>
    </>
  );
}
