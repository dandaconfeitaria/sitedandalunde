import type { Metadata } from "next";
import SectionPage, { type SectionData } from "../section-page";
export const metadata: Metadata = { title: "Sabores | Dandalundê", description: "Conheça os doces, salgados, pães e bebidas da Dandalundê.", openGraph:{title:"Sabores | Dandalundê",description:"Conheça os doces, salgados, pães e bebidas da Dandalundê.",images:[]},twitter:{title:"Sabores | Dandalundê",description:"Conheça os doces, salgados, pães e bebidas da Dandalundê.",images:[]} };
const data: SectionData = { eyebrow:"Cardápio artesanal", title:"Sabores que despertam", accent:"afeto e memória.", intro:"Nosso cardápio reúne texturas, aromas e apresentações que tornam cada encontro mais acolhedor e memorável.", theme:"theme-cream", items:[
  {label:"Salgados",title:"Quiches, folhados e clássicos",text:"Empadas folhadas, mini pizzas, pastéis, brioches, quiches, pães de queijo e outras opções para compor sua mesa."},
  {label:"Confeitaria",title:"Doces que encantam",text:"Brigadeiros, brownies, mousses, caseirinhos, cucas, bolos e sobremesas artesanais."},
  {label:"Mesa afetiva",title:"Pães e acompanhamentos",text:"Focaccias, pães artesanais, sanduíches, patês e geleias para diferentes momentos do dia."},
  {label:"Bebidas",title:"Para completar a experiência",text:"Café passado, suco de laranja, água e opções planejadas conforme o formato do atendimento."}
], featureTitle:"O sabor começa antes da primeira mordida.", featureText:"Na neurogastronomia, aparência, aroma, temperatura e textura criam expectativa. Por isso, pensamos o cardápio como uma experiência multissensorial.", steps:[
  {title:"Escolha o momento",text:"Café da manhã, coffee break, celebração, almoço ou encontro noturno."},{title:"Combine variedades",text:"Equilibramos opções leves, intensas, doces e salgadas."},{title:"Personalize",text:"A seleção final considera público, serviço e estilo desejado."}
], cta:"Vamos montar uma seleção que tenha a sua cara?", ctaText:"Conte o tipo de ocasião e nós ajudamos a construir o cardápio.", ctaHref:"/planejar?tipo=encomenda" };
export default function Page(){return <SectionPage data={data}/>}
