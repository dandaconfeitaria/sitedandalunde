import assert from "node:assert/strict";
import test from "node:test";
import { registerHooks } from "node:module";
import { DatabaseSync } from "node:sqlite";
import { readdirSync, readFileSync } from "node:fs";

const sqlite = new DatabaseSync(":memory:");
const migrations = new URL("../drizzle/", import.meta.url);
for (const filename of readdirSync(migrations).filter(name => name.endsWith(".sql")).sort()) {
  sqlite.exec(readFileSync(new URL(filename, migrations), "utf8"));
}
const statement = (sql, params = []) => ({
  bind: (...values) => statement(sql, values),
  run: async () => sqlite.prepare(sql).run(...params),
  all: async () => ({ results: sqlite.prepare(sql).all(...params) }),
  raw: async () => {
    const query = sqlite.prepare(sql);
    query.setReturnArrays(true);
    return query.all(...params);
  },
});
globalThis.musicTestEnv = {
  DB: {
    prepare: statement,
    batch: async queries => Promise.all(queries.map(query => query.all())),
  },
};
registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === "cloudflare:workers") {
      return { url: "data:text/javascript,export const env = globalThis.musicTestEnv", shortCircuit: true };
    }
    return nextResolve(specifier, context);
  },
});

const workerUrl = new URL("../dist/server/index.js", import.meta.url);
workerUrl.searchParams.set("test", String(Date.now()));
const { default: worker } = await import(workerUrl.href);

function send(path, headers, init = {}) {
  return worker.fetch(
    new Request("http://localhost" + path, { ...init, headers: { accept: "text/html", ...headers } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

async function render(path, headers = {}) {
  const response = await send(path, headers);
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  return response.text();
}

test("Music Connect protects contact details and supports consent revocation", async () => {
  const memberHeaders = id => ({ "oai-authenticated-user-id": id });
  const post = async (id, action, fields) => {
    const response = await send("/music-connect/acoes", {
      ...memberHeaders(id), "sec-fetch-site": "same-origin", "content-type": "application/x-www-form-urlencoded",
    }, { method: "POST", body: new URLSearchParams({ acao: action, ...fields }) });
    assert.equal(response.status, 303, await response.text());
    assert.match(response.headers.get("location"), /estado=(salvo|excluido)/);
  };
  const register = (id, name, contact, intent) => post(id, "perfil", {
    nome: name, contato: contact, genero: "Jazz",
    intencao: intent, gosto: "Doces", consentimento: "sim",
  });
  await register("one", "Alice Teste", "alice@example.org", "pessoal");
  await register("two", "Bruno Teste", "bruno@example.org", "ambos");
  await register("three", "Carla Teste", "", "profissional");
  const anonymous = await render("/music-connect");
  assert.match(anonymous, /Entrar com ChatGPT/);
  assert.doesNotMatch(anonymous, /Alice Teste/);
  const suggested = await render("/music-connect", memberHeaders("two"));
  assert.match(suggested.replaceAll("<!-- -->", ""), /100% de afinidade/);
  assert.doesNotMatch(suggested, /alice@example.org/);
  assert.doesNotMatch(await render("/music-connect", memberHeaders("one")), /Carla Teste/);
  await post("two", "conectar", { pessoa: "one", intencao: "pessoal" });
  assert.match((await render("/music-connect", memberHeaders("one"))).replaceAll("<!-- -->", ""), /Conexão pessoal/);
  await post("one", "aceitar", { pessoa: "two" });
  assert.doesNotMatch(await render("/music-connect", memberHeaders("two")), /alice@example.org/);
  await post("one", "compartilhar", { pessoa: "two" });
  assert.match(await render("/music-connect", memberHeaders("two")), /alice@example.org/);
  await post("one", "revogar", { pessoa: "two" });
  assert.doesNotMatch(await render("/music-connect", memberHeaders("two")), /alice@example.org/);
  await post("one", "excluir", { confirmar: "sim" });
  assert.doesNotMatch(await render("/music-connect", memberHeaders("two")), /Alice Teste/);
});

test("home offers the primary journeys", async () => {
  const html = await render("/");
  assert.match(html, /Quero um casamento/);
  assert.match(html, /Quero uma formatura/);
  assert.match(html, /planejar\?tipo=b2b/);
});

test("planning route responds with the chosen service", async () => {
  const html = await render("/planejar?tipo=formatura");
  assert.match(html, /Formatura/);
  assert.match(html, /Convidados estimados/);
});
