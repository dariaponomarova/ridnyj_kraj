import Wave from './Wave';

export default function PageHero({ eyebrow, title, text, img, imgPosition = '50% 60%' }) {
  return (
    <section className="page-hero">
      <div className="container split page-hero__inner">
        <div className="page-hero__text">
          <div className="eyebrow">{eyebrow}</div>
          <h1 className="h1">{title}</h1>
          {text && <p className="lead">{text}</p>}
        </div>
        {img && (
          <div className="page-hero__img">
            <img src={img} alt="" style={{ objectPosition: imgPosition }} />
          </div>
        )}
      </div>
      <Wave />
    </section>
  );
}
