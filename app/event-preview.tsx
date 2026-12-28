"use client";

import { useState } from "react";
import { estimateMenu, guestCount } from "./planejar/estimate";

const occasions = [
  { id: "coffee", name: "Coffee break" },
  { id: "casamento", name: "Casamento" },
  { id: "formatura", name: "Formatura" },
];
const format = new Intl.NumberFormat("pt-BR");
const range = (values: number[]) => values.map(value => format.format(value)).join(" a ");

export default function EventPreview() {
  const [occasion, setOccasion] = useState("coffee");
  const [guests, setGuests] = useState("40");
  const count = guestCount(guests, 0);
  const { savory, sweet } = estimateMenu(occasion, count);
  return <section className="event-preview" aria-labelledby="event-preview-title">
    <div className="event-preview-copy">
      <p className="eyebrow">Planeje sua mesa</p>
      <h2 id="event-preview-title">Quantas pessoas vêm?</h2>
      <p>Escolha o evento e veja uma estimativa de salgados e doces na hora.</p>
    </div>
    <form className="event-preview-form" action="/planejar" method="get">
      <div className="event-preview-fields">
        <label>Ocasião<select name="tipo" value={occasion} onChange={event => setOccasion(event.target.value)}>
          {occasions.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
        </select></label>
        <label>Convidados<input name="convidados" value={guests} onChange={event => setGuests(event.target.value)} type="number" inputMode="numeric" min={1} max={2000} required /></label>
      </div>
      <div className="event-preview-result" aria-live="polite" aria-atomic="true">
        {count ? <dl><div><dt>Salgados</dt><dd>{range(savory)}</dd></div><div><dt>Doces</dt><dd>{range(sweet)}</dd></div></dl> : <p>Informe de 1 a 2.000 convidados para ver a estimativa.</p>}
      </div>
      <p>Estimativa para até 4 horas, sem refeição principal.</p>
      <button className="button" type="submit">Personalizar meu evento</button>
    </form>
  </section>;
}
