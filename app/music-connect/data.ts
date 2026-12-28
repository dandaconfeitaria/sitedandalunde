import { headers } from "next/headers";
import { env } from "cloudflare:workers";

export async function memberIdentity() {
  const values = await headers();
  return values.get("oai-authenticated-user-id");
}

export function isAgendaEditor(id: string) {
  return id === (env as unknown as { MUSIC_CONNECT_EDITOR_ID?: string }).MUSIC_CONNECT_EDITOR_ID;
}
