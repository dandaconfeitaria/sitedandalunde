import { and, eq } from "drizzle-orm";
import { getDb } from "../../../db";
import { connections, events, members, playlists } from "../../../db/schema";
import { isAgendaEditor, memberIdentity } from "../data";
import { genres, intentLabels, musicPath, sharedIntents, tastes } from "../options";

export async function POST(request: Request) {
  const back = (status: string, section = "perfil") =>
    new Response(null, { status: 303, headers: { Location: `${musicPath}?estado=${status}#${section}`, "Cache-Control": "no-store" } });
  if (request.headers.get("sec-fetch-site") !== "same-origin") return new Response("Origem inválida", { status: 403 });
  const id = await memberIdentity();
  if (!id) return new Response("Entre para continuar", { status: 401 });
  const body = await request.text();
  if (body.length > 8192 || !request.headers.get("content-type")?.startsWith("application/x-www-form-urlencoded")) return back("invalido");
  const form = new URLSearchParams(body);
  const field = (key: string) => (form.get(key) ?? "").trim();
  const db = getDb();
  const action = field("acao");
  if (action === "evento" && isAgendaEditor(id)) {
    const title = field("titulo"), location = field("local"), start = field("inicio");
    const date = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(start) ? new Date(start + ":00-03:00") : null;
    if (!title || title.length > 100 || !location || location.length > 140 || !date || !(date.getTime() > Date.now())) return back("invalido", "agenda");
    await db.insert(events).values({ id: crypto.randomUUID(), title, location, startsAt: date.toISOString() });
    return back("salvo", "agenda");
  }
  if (action === "excluir") {
    if (field("confirmar") !== "sim") return back("invalido");
    await db.delete(members).where(eq(members.id, id));
    return back("excluido");
  }
  const current = await db.query.members.findFirst({ where: eq(members.id, id) });
  if (action === "perfil") {
    const name = field("nome"), profession = field("profissao"), intent = field("intencao");
    const taste = field("gosto"), contact = field("contato");
    const selected = genres.filter(genre => form.getAll("genero").includes(genre));
    if (field("consentimento") !== "sim" || !name || name.length > 60 || profession.length > 80 ||
        !Object.hasOwn(intentLabels, intent) || !tastes.includes(taste) || !selected.length ||
        (contact && (contact.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)))) return back("invalido");
    const data = { name, field: profession, intent, taste, contact, genres: JSON.stringify(selected), consentAt: Date.now() };
    if (current?.contact !== contact) {
      await db.batch([
        db.insert(members).values({ id, goal: "", ...data }).onConflictDoUpdate({ target: members.id, set: data }),
        db.update(connections).set({ firstShares: false }).where(eq(connections.first, id)),
        db.update(connections).set({ secondShares: false }).where(eq(connections.second, id)),
      ]);
    } else {
      await db.insert(members).values({ id, goal: "", ...data }).onConflictDoUpdate({ target: members.id, set: data });
    }
    return back("salvo");
  }
  if (!current) return back("perfil");
  if (action === "playlist" || action === "remover-playlist") {
    if (action === "remover-playlist") {
      await db.delete(playlists).where(and(eq(playlists.id, field("id")), eq(playlists.owner, id)));
      return back("salvo", "playlists");
    }
    const title = field("titulo");
    let url: URL;
    try { url = new URL(field("url")); } catch { return back("invalido", "playlists"); }
    if (!title || title.length > 80 || url.origin !== "https://open.spotify.com" ||
        !/^\/playlist\/[A-Za-z0-9]{22}$/.test(url.pathname) || url.username || url.password) return back("invalido", "playlists");
    const existing = await db.query.playlists.findMany({ where: eq(playlists.owner, id), columns: { id: true }, limit: 10 });
    if (existing.length >= 10) return back("limite", "playlists");
    const result = await db.insert(playlists).values({ id: crypto.randomUUID(), owner: id, title, url: url.origin + url.pathname }).onConflictDoNothing().returning({ id: playlists.id });
    return back(result.length ? "salvo" : "duplicado", "playlists");
  }
  const other = field("pessoa");
  if (!other || other === id || other.length > 200) return back("invalido", "conexoes");
  const [first, second] = [id, other].sort();
  const pair = and(eq(connections.first, first), eq(connections.second, second));
  if (action === "conectar") {
    const target = await db.query.members.findFirst({ where: eq(members.id, other), columns: { intent: true } });
    const intent = field("intencao");
    if (!target || !sharedIntents(current.intent, target.intent).includes(intent)) return back("invalido", "conexoes");
    await db.insert(connections).values({ first, second, requester: id, intent }).onConflictDoNothing();
  } else if (action === "aceitar") {
    await db.update(connections).set({ accepted: true }).where(and(pair, eq(connections.requester, other), eq(connections.accepted, false)));
  } else if (action === "remover") {
    await db.delete(connections).where(pair);
  } else if (action === "compartilhar" || action === "revogar") {
    const shares = action === "compartilhar";
    if (shares && !current.contact) return back("contato");
    await db.update(connections).set(first === id ? { firstShares: shares } : { secondShares: shares })
      .where(and(pair, eq(connections.accepted, true)));
  } else {
    return back("invalido", "conexoes");
  }
  return back("salvo", "conexoes");
}
