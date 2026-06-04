import { Link } from 'react-router-dom';

import { heroThemes, methodologyPoints, researchEntries } from '../data/siteContent';

export default function HomePage() {
  const highlights = researchEntries.slice(0, 3);

  return (
    <div className="page-stack">
      <section className="hero" data-reveal>
        <div className="hero-copy">
          <p className="eyebrow">Редакционный взгляд на мужское здоровье</p>
          <h1>Что действительно стоит за разговорами о тестостероне и БАДах</h1>
          <p className="hero-summary">
            Короткий инфосайт о сне, дефицитах, добавках и образе жизни с аккуратной подачей
            исследований и без агрессивных обещаний.
          </p>

          <div className="hero-actions">
            <Link className="button button--primary" to="/research">
              Смотреть материалы
            </Link>
            <Link className="button button--secondary" to="/faq">
              Частые вопросы
            </Link>
          </div>
        </div>

        <aside className="hero-note">
          <p className="hero-note__label">Фокус проекта</p>
          <p className="hero-note__text">
            Здесь нет схем приема и обещаний «поднять тестостерон за две недели». Это спокойный
            пример сайта, где доказательность важнее витринной риторики.
          </p>
        </aside>
      </section>

      <section className="topic-grid" data-reveal>
        {heroThemes.map((theme) => (
          <article className="topic-card" key={theme.title}>
            <h2>{theme.title}</h2>
            <p>{theme.description}</p>
          </article>
        ))}
      </section>

      <section className="method-section" data-reveal>
        <div className="section-heading">
          <p className="eyebrow">Подход</p>
          <h2>Как читать данные спокойно</h2>
        </div>

        <div className="method-grid">
          {methodologyPoints.map((item) => (
            <article className="method-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="featured-section" data-reveal>
        <div className="section-heading">
          <p className="eyebrow">Избранное</p>
          <h2>Материалы, с которых удобно начать</h2>
        </div>

        <div className="featured-grid">
          {highlights.map((entry) => (
            <article className="featured-card" key={entry.id}>
              <div className="featured-card__meta">
                <p className="card-tag">{entry.category}</p>
              </div>
              <h3>{entry.title}</h3>
              <p>{entry.takeaway}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
