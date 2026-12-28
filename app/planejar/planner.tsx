"use client";

import { useState } from "react";
import { estimateMenu } from "./estimate";
import { instagram, SiteFooter, SiteHeader } from "../section-page";

type Kind = "casamento" | "formatura" | "encomenda" | "coffee" | "b2b" | "jantar";
const kinds: { id: Kind; label: string; intro: string }[] = [
  { id: "casamento", label: "Casamento", intro: "Uma mesa e um serviço que tenham a cara do casal." },
  { id: "formatura", label: "Formatura", intro: "Uma celebração planejada para a sua conquista." },
  { id: "coffee", label: "Evento / coffee break", intro: "Para reunir convidados, clientes ou sua equipe." },
  { id: "encomenda", label: "Encomenda", intro: "O doce, o salgado ou o bolo certo para o momento." },
  { id: "b2b", label: "B2B / terceirização", intro: "Produção para complementar a operação do seu negócio." },
  { id: "jantar", label: "Jantar harmonizado", intro: "Consulte as próximas experiências e disponibilidade." },
];
const whatsapp = process.env.NEXT_PUBLIC_DANDALUNDE_WHATSAPP ?? "";
const validKind = (value: string): Kind => kinds.find(k => k.id === value)?.id ?? "casamento";
const formatNumber = (value: number) => new Intl.NumberFormat("pt-BR").format(value);

export default function Planner({ initialType, initialPeople }: { initialType: string; initialPeople: number }) {
  const [kind, setKind] = useState<Kind>(validKind(initialType));
  const [people, setPeople] = useState(initialPeople);
  const [hours, setHours] = useState(4);
  const [meal, setMeal] = useState(false);
  const [date, setDate] = useState("");
  const [service, setService] = useState("entrega");
  const [product, setProduct] = useState("");
  const [units, setUnits] = useState(100);
  const [frequency, setFrequency] = useState("semanal");
  const isEvent = kind === "casamento" || kind === "formatura" || kind === "coffee";
  const isSimple = kind === "jantar";
  const selected = kinds.find(k => k.id === kind)!;
  const n = Math.max(1, Math.min(2000, Number(people) || 1));
  const u = Math.max(1, Math.min(100000, Number(units) || 1));
  const { savory, sweet } = estimateMenu(kind, n, hours, meal);
  const dateText = date ? date.split("-").reverse().join("/") : "a definir";
  const serviceText = service === "montagem" ? "montagem, louças e bebidas" : service === "equipe" ? "montagem, louças, bebidas e equipe de apoio" : "somente entrega";
  let summary = "";
  if (isEvent) {
    summary = "Olá, Dandalundê! Quero planejar " + (kind === "coffee" ? "um evento / coffee break" : "uma " + (kind === "formatura" ? "formatura" : "celebração de casamento")) + ".\n" +
      "Data: " + dateText + ". Convidados: " + n + ". Duração aproximada: " + hours + " h.\n" +
      "Formato: " + (meal ? "com refeição principal" : "mesa de salgados / coquetel") + ". Serviço de interesse: " + serviceText + ".\n" +
      "Referência inicial do site: " + savory[0] + "–" + savory[1] + " salgados e " + sweet[0] + "–" + sweet[1] + " doces. Gostaria de uma proposta personalizada.";
  } else if (kind === "encomenda") {
    summary = "Olá, Dandalundê! Gostaria de fazer uma encomenda.\nProduto / ideia: " + (product.trim() || "a definir") + ". Quantidade aproximada: " + u + " unidades. Data: " + dateText + ". Podemos conversar sobre opções e disponibilidade?";
  } else if (kind === "b2b") {
    summary = "Olá, Dandalundê! Tenho interesse em terceirização / fornecimento B2B.\nProduto: " + (product.trim() || "a definir") + ". Volume aproximado: " + u + " unidades por entrega. Frequência: " + frequency + ". Data para começar: " + dateText + ". Podemos conversar sobre uma proposta?";
  } else {
    summary = "Olá, Dandalundê! Tenho interesse em um jantar harmonizado. Data de interesse: " + dateText + ". Pessoas: " + n + ". Gostaria de saber a disponibilidade.";
  }
  const waHref = whatsapp ? "https://wa.me/" + whatsapp + "?text=" + encodeURIComponent(summary) : instagram;

  return <main className="planner-page" id="conteudo">
    <a className="skip-link" href="#planejamento">Pular para o planejador</a>
    <SiteHeader />
    <div className="planner-head" id="planejamento">
      <a className="back-home" href="/">← Página inicial</a>
      <p className="eyebrow">Planeje com a Dandalundê</p>
      <h1>O primeiro passo <em>é escolher o seu momento.</em></h1>
      <p>Escolha o serviço e informe o que já sabe. Você verá um ponto de partida para conversar com nossa equipe.</p>
    </div>
    <section className="planner-shell" aria-labelledby="service-title">
      <div className="planner-main">
        <h2 id="service-title">1. Qual serviço você procura?</h2>
        <div className="planner-options" role="group" aria-label="Tipo de serviço">
          {kinds.map(k => <button type="button" key={k.id} aria-pressed={kind === k.id} className={kind === k.id ? "active" : ""} onClick={() => setKind(k.id)}>{k.label}</button>)}
        </div>
        <p className="planner-intro">{selected.intro}</p>

        {isEvent && <div className="planner-fields" key={kind}>
          <h2>2. Conte o básico do evento</h2>
          <div className="planner-field-grid">
            <label>Convidados estimados<input type="number" min="1" max="2000" inputMode="numeric" value={people} onChange={e => setPeople(Number(e.target.value))} /></label>
            <label>Data, se já souber<input type="date" value={date} onChange={e => setDate(e.target.value)} /></label>
            <label>Duração aproximada<select value={hours} onChange={e => setHours(Number(e.target.value))}><option value="2">Até 2 horas</option><option value="4">Cerca de 4 horas</option><option value="6">Mais de 4 horas</option></select></label>
            <label>Como será a alimentação?<select value={meal ? "refeicao" : "coquetel"} onChange={e => setMeal(e.target.value === "refeicao")}><option value="coquetel">Mesa de salgados / coquetel</option><option value="refeicao">Também haverá refeição principal</option></select></label>
            <label className="planner-wide">O que você gostaria de incluir?<select value={service} onChange={e => setService(e.target.value)}><option value="entrega">Somente entrega</option><option value="montagem">Montagem, louças e bebidas</option><option value="equipe">Montagem, louças, bebidas e equipe de apoio</option></select></label>
          </div>
        </div>}

        {(kind === "encomenda" || kind === "b2b") && <div className="planner-fields">
          <h2>2. Conte o que você precisa</h2>
          <div className="planner-field-grid">
            <label className="planner-wide">{kind === "b2b" ? "Qual produto seu negócio procura?" : "Qual produto você imagina?"}<input type="text" maxLength={120} placeholder={kind === "b2b" ? "Ex.: quiches, bolos, geleias" : "Ex.: bolo, docinhos, salgados"} value={product} onChange={e => setProduct(e.target.value)} /></label>
            <label>{kind === "b2b" ? "Unidades por entrega (aprox.)" : "Unidades estimadas"}<input type="number" min="1" max="100000" inputMode="numeric" value={units} onChange={e => setUnits(Number(e.target.value))} /></label>
            <label>{kind === "b2b" ? "Início desejado" : "Data desejada"}<input type="date" value={date} onChange={e => setDate(e.target.value)} /></label>
            {kind === "b2b" && <label className="planner-wide">Frequência desejada<select value={frequency} onChange={e => setFrequency(e.target.value)}><option value="pontual">Pontual</option><option value="semanal">Semanal</option><option value="quinzenal">Quinzenal</option><option value="a definir">Ainda não sei</option></select></label>}
          </div>
        </div>}
        {kind === "jantar" && <div className="planner-fields"><h2>2. Conte seu interesse</h2><div className="planner-field-grid"><label>Pessoas interessadas<input type="number" min="1" max="2000" inputMode="numeric" value={people} onChange={e => setPeople(Number(e.target.value))} /></label><label>Data de interesse, se houver<input type="date" value={date} onChange={e => setDate(e.target.value)} /></label></div></div>}
      </div>

      <aside className="planner-result" aria-live="polite">
        <p className="eyebrow">Seu ponto de partida</p>
        <h2>{selected.label}</h2>
        {isEvent ? <>
          <div className="planner-result-row"><span>Convidados</span><strong>{formatNumber(n)}</strong></div>
          <div className="planner-result-row"><span>Salgados</span><strong>{formatNumber(savory[0])} a {formatNumber(savory[1])}</strong></div>
          <div className="planner-result-row"><span>Doces</span><strong>{formatNumber(sweet[0])} a {formatNumber(sweet[1])}</strong></div>
          <p className="planner-result-note">Faixa ilustrativa para {meal ? "evento com refeição principal" : (hours > 4 ? "evento com mais de 4 horas" : "evento de até 4 horas")}. O cardápio, bebidas, formato de serviço e restrições alimentares serão definidos com a equipe. Esta estimativa não é um orçamento nem garante disponibilidade.</p>
        </> : kind === "encomenda" || kind === "b2b" ? <>
          <div className="planner-result-row"><span>{kind === "b2b" ? "Volume por entrega" : "Quantidade desejada"}</span><strong>{formatNumber(u)} un.</strong></div>
          <p className="planner-result-note">A equipe confirma opções, quantidades viáveis, prazo e investimento antes de fechar o pedido.</p>
        </> : <p className="planner-result-note">Pergunte pelas próximas datas, cardápio e vagas disponíveis.</p>}
        <div className="planner-next">
          <p className="eyebrow">3. Próximo passo</p>
          <a className="button" href={waHref} target="_blank" rel="noopener noreferrer">{kind === "jantar" ? "Consultar próximas datas ↗" : whatsapp ? "Pedir proposta no WhatsApp ↗" : "Pedir proposta pelo Instagram ↗"}</a>
          {!isSimple && <small>O resumo será preenchido na mensagem. Revise antes de enviar.</small>}
        </div>
      </aside>
    </section>
    <section className="planner-reassurance"><h2>Da ideia à mesa, <em>com você.</em></h2><p>Dan, Patrick e sua equipe ajudam a ajustar a seleção ao horário, ao número de pessoas, ao local e ao estilo da ocasião.</p></section>
    <SiteFooter />
  </main>;
}
