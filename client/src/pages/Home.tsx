import { useEffect, useState } from "react";
import StockChart from "../components/StockChart";
import { content, links, type Lang } from "../content";

const sqlSnippet = `WITH alteracoes AS (
  SELECT cod_item, dt_alteracao, valor_de, valor_para,
         ROW_NUMBER() OVER (
           PARTITION BY cod_item
           ORDER BY dt_alteracao DESC
         ) AS rn
  FROM log_item
)
SELECT * FROM alteracoes WHERE rn = 1;`;

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem("lang");
    if (saved === "pt" || saved === "en") return saved;
  } catch {
    /* sem acesso ao storage: segue o idioma do navegador */
  }
  return navigator.language.toLowerCase().startsWith("pt") ? "pt" : "en";
}

export default function Home() {
  const [lang, setLang] = useState<Lang>(initialLang);
  const t = content[lang];

  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
    try {
      localStorage.setItem("lang", lang);
    } catch {
      /* ignora */
    }
  }, [lang]);

  return (
    <div className="site">
      <a className="skip" href="#main">
        {lang === "pt" ? "Pular para o conteúdo" : "Skip to content"}
      </a>

      <header className="topbar">
        <a className="brand" href="#top">
          Maida Martins
        </a>
        <nav aria-label={lang === "pt" ? "Seções" : "Sections"}>
          <a href="#about">{t.nav.about}</a>
          <a href="#work">{t.nav.work}</a>
          <a href="#projects">{t.nav.projects}</a>
          <a href="#path">{t.nav.path}</a>
          <a href="#contact">{t.nav.contact}</a>
        </nav>
        <button className="lang" onClick={() => setLang(lang === "pt" ? "en" : "pt")}>
          {t.nav.switchTo}
        </button>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="hero-text">
            <h1>{t.hero.title}</h1>
            <p className="lead">{t.hero.lead}</p>
            <div className="hero-actions">
              <a className="button" href="#projects">
                {t.hero.cta}
              </a>
              <a className="text-link" href={links.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a className="text-link" href={links.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </div>
          </div>
          <StockChart lang={lang} />
        </section>

        <section className="block about" id="about">
          <h2>{t.about.title}</h2>
          <div className="about-grid">
            <div className="about-text">
              {t.about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="about-off">
              <h3>{t.about.offTitle}</h3>
              <ul>
                {t.about.off.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="block" id="work">
          <h2>{t.work.title}</h2>
          <div className="work">
            <dl className="work-list">
              {t.work.items.map((item) => (
                <div key={item.title}>
                  <dt>{item.title}</dt>
                  <dd>{item.text}</dd>
                </div>
              ))}
            </dl>
            <figure className="sql">
              <pre>
                <code>{sqlSnippet}</code>
              </pre>
              <figcaption>{t.sql.caption}</figcaption>
            </figure>
          </div>
        </section>

        <section className="block" id="projects">
          <h2>{t.projects.title}</h2>
          <p className="section-intro">{t.projects.intro}</p>

          <div className="projects">
            {t.projects.list.map((p, i) => (
              <article key={p.name} className={`project ${i === 0 ? "featured" : ""} ${p.status}`}>
                {p.image && (
                  <a className="shot" href={p.repo} target="_blank" rel="noreferrer">
                    <img src={p.image} alt={p.imageAlt} loading="lazy" />
                  </a>
                )}
                <div className="project-body">
                  <h3>{p.name}</h3>
                  {p.status === "building" && <p className="badge">{t.projects.building}</p>}
                  <p className="summary">{p.summary}</p>
                  <p className="detail">{p.detail}</p>
                  <ul className="tags" aria-label="Stack">
                    {p.stack.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                  {p.repo && (
                    <a className="text-link" href={p.repo} target="_blank" rel="noreferrer">
                      {t.projects.code}
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="block split" id="path">
          <div>
            <h2>{t.path.title}</h2>
            <ol className="timeline">
              {t.path.steps.map((s) => (
                <li key={s.when + s.title}>
                  <span className="when">{s.when}</span>
                  <span className="what">{s.title}</span>
                  <span className="where">{s.place}</span>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2>{t.stack.title}</h2>
            <dl className="stack">
              {t.stack.groups.map((g) => (
                <div key={g.name}>
                  <dt>{g.name}</dt>
                  <dd>{g.items}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="block contact" id="contact">
          <h2>{t.contact.title}</h2>
          <p>{t.contact.text}</p>
          <div className="hero-actions">
            <a className="button" href={links.email}>
              {t.contact.email}
            </a>
            <a className="text-link" href={links.linkedin} target="_blank" rel="noreferrer">
              {t.contact.linkedin}
            </a>
            <a className="text-link" href={links.github} target="_blank" rel="noreferrer">
              {t.contact.github}
            </a>
          </div>
          <p className="mail">1maida.martins@gmail.com</p>
        </section>
      </main>

      <footer className="footer">{t.footer}</footer>
    </div>
  );
}
