import type { Metadata } from "next";
import SectionPage, { type SectionData } from "../section-page";
export const metadata: Metadata = { title: "Soluções | Dandalundê", description: "Coffee breaks, eventos e encomendas artesanais em Pelotas.", openGraph:{title:"Soluções | Dandalundê",description:"Coffee breaks, eventos e encomendas artesanais em Pelotas.",images:[]},twitter:{title:"Soluções | Dandalundê",description:"Coffee breaks, eventos e encomendas artesanais em Pelotas.",images:[]} };
const data: SectionData = { eyebrow:"Soluções Dandalundê", title:"Do cardápio à montagem,", accent:"cuidado em cada etapa.", intro:"Criamos soluções completas para empresas, celebrações e encontros, combinando produção artesanal, organização e atendimento próximo.", theme:"theme-caramel", items:[
  {label:"Empresas",title:"Coffee breaks",text:"Cardápios para reuniões, palestras e treinamentos, com opções de bebidas, louças, montagem e apoio operacional."},
  {label:"Celebrações",title:"Casamentos e formaturas",text:"Doces, salgados e mesas personalizadas para ocasiões que merecem ser lembradas com carinho."},
  {label:"Sob medida",title:"Eventos especiais",text:"Propostas integradas conforme o número de convidados, horário, espaço e estilo da experiência."},
  {label:"Para compartilhar",title:"Encomendas artesanais",text:"Bolos, doces, salgados, pães e kits preparados para comemorar ou presentear."}
], featureTitle:"Você aproveita o momento. Nós cuidamos dos detalhes.", featureText:"Cada proposta é construída considerando fluxo, variedade, quantidade por pessoa, apresentação e ritmo do evento.", steps:[
  {title:"Conte sua ideia",text:"Informe a ocasião, a data e o número de convidados."},{title:"Receba uma proposta",text:"Combinamos cardápio e serviços conforme sua necessidade."},{title:"Viva a experiência",text:"A equipe Dandalundê organiza a execução para você receber bem."}
], cta:"Qual solução combina com o seu momento?", ctaText:"Comece enviando apenas a data, a ocasião e o número estimado de pessoas." };
export default function Page(){return <SectionPage data={data}/>}
