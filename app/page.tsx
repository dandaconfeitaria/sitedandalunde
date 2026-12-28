import { SiteFooter, SiteHeader } from "./section-page";
import EventPreview from "./event-preview";

const journeys = [
  { href: "/planejar?tipo=casamento", label: "Quero um casamento", note: "Uma celebração com a identidade do casal", number: "01" },
  { href: "/planejar?tipo=formatura", label: "Quero uma formatura", note: "Para comemorar cada conquista", number: "02" },
  { href: "/planejar?tipo=encomenda", label: "Quero fazer uma encomenda", note: "Bolos, doces, salgados e muito mais", number: "03" },
  { href: "/planejar?tipo=coffee", label: "Quero um evento ou coffee", note: "Receber bem em qualquer ocasião", number: "04" },
  { href: "/planejar?tipo=b2b", label: "Busco produção para minha empresa", note: "Fornecimento e terceirização B2B", number: "05" },
];

export default function Home() {
  return <main id="conteudo">
    <a className="skip-link" href="#conteudo-principal">Pular para o conteúdo</a>
    <SiteHeader />
    <aside className="music-home"><div><strong>Dandalundê Music Connect</strong><span>Sabores que aproximam. Músicas que conectam.</span></div><a className="button small" href="/music-connect">Conheça o Music Connect</a></aside>
    <section className="landing-hero" id="conteudo-principal">
      <div className="landing-intro">
        <p className="eyebrow">Dandalundê · Confeitaria e Eventos · Pelotas, RS</p>
        <h1>Seu momento merece <em>ser saboreado.</em></h1>
        <p>Da encomenda especial ao grande evento, criamos propostas com sabor artesanal, cuidado no serviço e atenção aos detalhes.</p>
        <a className="landing-inline-link" href="#experiencias">Conheça o que fazemos <span aria-hidden="true">↓</span></a>
      </div>
      <div className="landing-paths" id="escolha">
        <p className="eyebrow">Por onde começamos?</p>
        <h2>O que você está planejando?</h2>
        <div className="landing-path-list">{journeys.map(j => <a key={j.href} href={j.href}><span className="landing-path-number">{j.number}</span><span><strong>{j.label}</strong><small>{j.note}</small></span><span className="landing-arrow" aria-hidden="true">↗</span></a>)}</div>
        <p className="landing-help">Ainda está decidindo? <a href="/planejar">Explore todas as opções.</a></p>
      </div>
    </section>

    <EventPreview />
    <section className="landing-story" id="experiencias">
      <div className="landing-photo"><img src="/bolo-dandalunde.jpeg" alt="Bolo artesanal da Dandalundê com acabamento de chocolate, confeitos e laço dourado" /></div>
      <div className="landing-story-copy"><p className="eyebrow">Uma marca. Múltiplas soluções.</p><h2>Uma experiência feita para <em>o seu momento.</em></h2><p>Encomendas artesanais, mesas para casamentos e formaturas, coffee breaks e soluções para empresas. O cardápio e o serviço são definidos com você, de acordo com a ocasião, os convidados e o espaço.</p><div className="landing-tags"><span>Confeitaria</span><span>Eventos</span><span>B2B</span><span>Experiências</span></div><a className="button" href="/solucoes">Conhecer as soluções <span aria-hidden="true">↗</span></a></div>
    </section>

    <section className="landing-twocol">
      <article><p className="eyebrow">Para negócios</p><h2>Seu cardápio pode crescer com a gente.</h2><p>Produção sob demanda e fornecimento para cafés, restaurantes, hotéis e outros negócios. Conte o produto, o volume aproximado e a frequência desejada.</p><a href="/planejar?tipo=b2b">Planejar uma parceria B2B ↗</a></article>
      <article><p className="eyebrow">Para reunir pessoas</p><h2>Uma mesa à altura da ocasião.</h2><p>De celebrações a encontros profissionais: seleção de salgados e doces, bebidas, louças, montagem e apoio, conforme a proposta.</p><a href="/planejar?tipo=coffee">Estimar meu evento ↗</a></article>
    </section>

    <section className="landing-news" id="novidades"><div><p className="eyebrow">Novidades Dandalundê</p><h2>Novos motivos para <em>sentar à mesa.</em></h2></div><div className="landing-news-grid"><article><span>01 / Experiência</span><h3>Jantares harmonizados</h3><p>Uma sequência gastronômica para compartilhar sabores, conversas e novas descobertas.</p><a href="/planejar?tipo=jantar">Consultar próximas experiências ↗</a></article></div></section>

    <section className="landing-about"><p className="eyebrow">Quem está por trás de cada detalhe</p><h2>Dan, Patrick <em>e sua equipe.</em></h2><p>A Dandalundê Confeitaria e Eventos reúne produção artesanal, gastronomia e cuidado no atendimento. Escutamos o que torna cada ocasião importante para criar uma experiência que faça sentido para você e para seus convidados.</p><a href="/sobre">Conheça a Dandalundê ↗</a></section>

    <section className="landing-end"><p className="eyebrow">O primeiro passo é simples</p><h2>Conte o que você imagina. <em>Nós ajudamos a dar forma.</em></h2><p>Escolha o serviço e informe os dados que já souber. Você receberá uma estimativa inicial de quantidades e poderá pedir uma proposta personalizada.</p><a className="button light" href="/planejar">Começar agora ↗</a></section>
    <SiteFooter />
  </main>;
}
