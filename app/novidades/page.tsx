import type { Metadata } from "next";
import SectionPage, { type SectionData } from "../section-page";
export const metadata: Metadata = { title: "Novidades | Dandalundê", description: "Jantares harmonizados da Dandalundê.", openGraph:{title:"Novidades | Dandalundê",description:"Jantares harmonizados da Dandalundê.",images:[]},twitter:{title:"Novidades | Dandalundê",description:"Jantares harmonizados da Dandalundê.",images:[]} };
const data: SectionData = { eyebrow:"Novas experiências", title:"Novidades para", accent:"sentar à mesa.", intro:"Experiências presenciais que unem gastronomia, vinhos e bons encontros.", theme:"theme-dark", items:[
  {label:"Experiência sensorial",title:"Jantares harmonizados",text:"Sequências gastronômicas conduzidas dos sabores mais leves aos mais intensos, acompanhadas por vinhos selecionados e apresentação de cada harmonização."},
  {label:"Para acompanhar",title:"Próximas datas",text:"Consulte diretamente a equipe sobre programação, vagas e formatos dos próximos jantares."}
], featureTitle:"A mesa também pode contar uma história.", featureText:"Nos jantares harmonizados, cada etapa conduz a percepção e cria uma progressão de aromas, sabores e intensidades.", steps:[
  {title:"Acompanhe as novidades",text:"As datas e cardápios são divulgados nos canais da Dandalundê."},{title:"Escolha sua experiência",text:"Consulte a disponibilidade para reservar um jantar harmonizado."},{title:"Compartilhe o momento",text:"Sabores ganham significado quando fazem parte da sua rotina e das suas conexões."}
], cta:"Quer saber das próximas experiências?", ctaText:"Consulte datas e disponibilidade dos jantares com a equipe Dandalundê.", ctaHref:"/planejar?tipo=jantar" };
export default function Page(){return <SectionPage data={data}/>}
