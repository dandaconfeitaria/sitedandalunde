import type { Metadata } from "next";
import SectionPage, { type SectionData } from "../section-page";
export const metadata: Metadata = { title: "Sobre | Dandalundê", description: "Conheça a história e o cuidado por trás da Dandalundê.", openGraph:{title:"Sobre | Dandalundê",description:"Conheça a história e o cuidado por trás da Dandalundê.",images:[]},twitter:{title:"Sobre | Dandalundê",description:"Conheça a história e o cuidado por trás da Dandalundê.",images:[]} };
const data: SectionData = { eyebrow:"Sobre a Dandalundê", title:"Afeto que vira", accent:"experiência.", intro:"A Dandalundê Confeitaria e Eventos nasceu em Pelotas para unir sabor, cuidado e criatividade em momentos que ficam na memória.", theme:"theme-rose", items:[
  {label:"Essência",title:"Produção artesanal",text:"Cada preparo recebe atenção em sabor, textura e apresentação."},
  {label:"Pessoas",title:"Dan, Patrick e sua equipe",text:"Uma equipe que cuida dos detalhes — da produção ao atendimento — com proximidade e responsabilidade."},
  {label:"Propósito",title:"Criar boas memórias",text:"Mais do que servir produtos, queremos participar de encontros importantes e tornar cada experiência acolhedora."},
  {label:"Visão",title:"Confeitaria e eventos",text:"Uma marca que integra gastronomia, organização, criatividade e soluções para pessoas e empresas."}
], featureTitle:"Uma dose de prazer feita para você.", featureText:"Esse compromisso orienta nossos produtos, eventos e parcerias: criar prazer, acolhimento e significado por meio da comida.", steps:[
  {title:"Escutar",text:"Entender a necessidade e o significado de cada ocasião."},{title:"Criar",text:"Transformar ideias em cardápios e experiências possíveis."},{title:"Cuidar",text:"Executar cada detalhe com atenção e presença."}
], cta:"Quer conhecer a Dandalundê mais de perto?", ctaText:"Acompanhe nossos bastidores, novidades e experiências." };
export default function Page(){return <SectionPage data={data}/>}
