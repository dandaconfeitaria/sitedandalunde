export const instagram = "https://www.instagram.com/dandalundeconfeitaria/";

export const navigation = [
  ["/planejar?tipo=casamento", "Casamentos"],
  ["/planejar?tipo=formatura", "Formaturas"],
  ["/planejar?tipo=encomenda", "Encomendas"],
  ["/para-empresas", "Para empresas"],
  ["/novidades", "Novidades"],
  ["/music-connect", "Music Connect"],
];

export type SectionData = {
  eyebrow: string;
  title: string;
  accent: string;
  intro: string;
  theme: string;
  items: { label: string; title: string; text: string }[];
  featureTitle: string;
  featureText: string;
  steps: { title: string; text: string }[];
  cta: string;
  ctaText: string;
  ctaHref?: string;
};

export function SiteHeader() {
  return <header className="topbar inner-nav">
    <a className="brand" href="/" aria-label="Dandalundê — página inicial"><img src="/logo-dandalunde.jpeg" alt="Dandalundê Confeitaria e Eventos" /></a>
    <nav aria-label="Navegação principal">{navigation.map(([href,label]) => <a href={href} key={href}>{label}</a>)}</nav>
    <a className="button small" href="/planejar">Planejar comigo</a>
    <details className="mobile-menu"><summary aria-label="Abrir menu"><span></span><span></span><span></span></summary><nav aria-label="Navegação móvel">{navigation.map(([href,label]) => <a href={href} key={href}>{label}</a>)}<a className="mobile-cta" href="/planejar">Planejar comigo ↗</a></nav></details>
  </header>;
}

export function SiteFooter() {
  return <footer><a href="/"><img src="/logo-dandalunde.jpeg" alt="Dandalundê Confeitaria e Eventos"/></a><div><a href="/sabores">Sabores</a><a href="/sobre">Sobre nós</a><a href={instagram} target="_blank" rel="noopener noreferrer">@dandalundeconfeitaria ↗</a><span>Pelotas · Rio Grande do Sul</span></div><p>Doces artesanais.<br/>Eventos memoráveis.</p></footer>;
}

export default function SectionPage({ data }: { data: SectionData }) {
  return <main className={`inner-page ${data.theme}`}>
    <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <SiteHeader />
    <section className="inner-hero" id="conteudo">
      <a className="back-home" href="/">← Página inicial</a>
      <div><p className="eyebrow">{data.eyebrow}</p><h1>{data.title}<br/><em>{data.accent}</em></h1></div>
      <p className="inner-intro">{data.intro}</p>
      <div className="inner-mark">d.</div>
    </section>
    <section className="inner-grid">
      {data.items.map((item, i) => <article key={item.title}><span>0{i+1} · {item.label}</span><h2>{item.title}</h2><p>{item.text}</p></article>)}
    </section>
    <section className="inner-feature">
      <div className="feature-orbit"><span>Dandalundê</span></div>
      <div><p className="eyebrow">Experiência pensada nos detalhes</p><h2>{data.featureTitle}</h2><p>{data.featureText}</p></div>
    </section>
    <section className="inner-process">
      <div><p className="eyebrow">Como funciona</p><h2>Do primeiro contato<br/><em>à experiência.</em></h2></div>
      <div>{data.steps.map((step,i)=><article key={step.title}><b>0{i+1}</b><div><h3>{step.title}</h3><p>{step.text}</p></div></article>)}</div>
    </section>
    <section className="inner-cta"><p className="eyebrow">Vamos conversar?</p><h2>{data.cta}</h2><p>{data.ctaText}</p><a className="button light" href={data.ctaHref ?? "/planejar"}>Começar a planejar ↗</a></section>
    <SiteFooter />
  </main>;
}
