import type { Metadata } from "next";
import Planner from "./planner";
import { guestCount } from "./estimate";

export const metadata: Metadata = {
  title: "Planeje sua experiência | Dandalundê",
  description: "Escolha o serviço, estime quantidades iniciais e converse com a Dandalundê sobre sua proposta.",
};

export default async function Page({ searchParams }: { searchParams: Promise<{ tipo?: string; convidados?: string }> }) {
  const { tipo, convidados } = await searchParams;
  return <Planner initialType={tipo ?? ""} initialPeople={guestCount(convidados)} />;
}
