import type { Metadata } from "next";
import SectionPage, { type SectionData } from "../section-page";
export const metadata: Metadata = { title: "Para empresas | Dandalundê", description: "Coffee breaks e produção terceirizada B2B para empresas.", openGraph:{title:"Para empresas | Dandalundê",description:"Coffee breaks e produção terceirizada B2B para empresas.",images:[]},twitter:{title:"Para empresas | Dandalundê",description:"Coffee breaks e produção terceirizada B2B para empresas.",images:[]} };
const data: SectionData = { eyebrow:"Dandalundê B2B", title:"Sua empresa cresce.", accent:"Nós cuidamos da produção.", intro:"Soluções para empresas que precisam receber bem, ampliar o cardápio ou contar com uma produção terceirizada confiável.", theme:"theme-sage", items:[
  {label:"Eventos corporativos",title:"Coffee breaks",text:"Atendimento para reuniões, treinamentos, palestras e ações de relacionamento com clientes e equipes."},
  {label:"Terceirização",title:"Produção sob demanda",text:"Fornecimento para cafés, restaurantes, hotéis, espaços de eventos e outros negócios."},
  {label:"Consistência",title:"Padrão e regularidade",text:"Planejamento de volumes e frequência para manter qualidade, apresentação e continuidade."},
  {label:"Personalização",title:"Solução para a sua operação",text:"Seleção de produtos alinhada ao público, posicionamento e rotina da empresa parceira."}
], featureTitle:"Uma parceria que amplia possibilidades.", featureText:"A terceirização permite oferecer novos produtos sem aumentar imediatamente a estrutura interna. A Dandalundê entra como parceira de produção e atendimento.", steps:[
  {title:"Mapeamos a demanda",text:"Produto desejado, volume, frequência e forma de entrega."},{title:"Alinhamos o padrão",text:"Definimos seleção, apresentação e dinâmica de fornecimento."},{title:"Construímos a parceria",text:"Acompanhamos a operação e ajustamos conforme a necessidade."}
], cta:"Vamos produzir juntos?", ctaText:"Para começar, informe o produto de interesse e uma estimativa de volume.", ctaHref:"/planejar?tipo=b2b" };
export default function Page(){return <SectionPage data={data}/>}
