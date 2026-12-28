export const genres = ["Jazz", "MPB", "Soul", "Pop", "Rock", "Samba", "Eletrônica", "Clássica", "Hip-hop", "Regional"];
export const intentLabels: Record<string, string> = { pessoal: "Pessoal", profissional: "Profissional", ambos: "Pessoal e profissional" };
export function sharedIntents(first: string, second: string) {
  return ["pessoal", "profissional"].filter(intent =>
    (first === intent || first === "ambos") && (second === intent || second === "ambos"));
}
export const tastes = ["Doces", "Salgados", "Equilíbrio"];
export const musicPath = "/music-connect";
