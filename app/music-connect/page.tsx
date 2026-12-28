import type { ReactNode } from "react";
import { asc, eq, gt, ne, or } from "drizzle-orm";
import { getDb } from "../../db";
import { connections, events, members } from "../../db/schema";
import { chatGPTSignInPath, chatGPTSignOutPath } from "../chatgpt-auth";
import { SiteFooter, SiteHeader } from "../section-page";
import { isAgendaEditor, memberIdentity } from "./data";
import { genres, intentLabels, musicPath, sharedIntents, tastes } from "./options";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Dandalundê Music Connect",
  description: "Sabores que aproximam. Músicas que conectam. Conexões pessoais e profissionais em Pelotas.",
};

const notices: Record<string, string> = {
  salvo: "Alteração salva.", excluido: "Seu perfil e os dados vinculados foram excluídos.",
  invalido: "Revise os campos e tente novamente.", perfil: "Crie seu perfil para continuar.",
  contato: "Inclua um e-mail de contato no seu perfil antes de compartilhar.",
  duplicado: "Esta playlist já está na coleção.", limite: "Seu perfil atingiu o limite de 10 playlists.",
};

function Form({ action, children }: { action: string; children: ReactNode }) {
  return <form method="post" action={musicPath + "/acoes"}>
    <input type="hidden" name="acao" value={action} />{children}
  </form>;
}

function Action({ action, person, label }: { action: string; person: string; label: string }) {
  return <Form action={action}><input type="hidden" name="pessoa" value={person} /><button className="music-secondary">{label}</button></Form>;
}

const pairings: Record<string, { name: string; description: string }> = {
  Doces: { name: "Brownie artesanal", description: "Chocolate intenso e textura macia para acompanhar uma faixa tranquila e uma boa conversa." },
  Salgados: { name: "Mini quiche de alho-poró", description: "Massa delicada e recheio cremoso para uma pausa salgada entre conversas." },
  Equilíbrio: { name: "Mini quiche e brownie", description: "Comece pela quiche e termine com chocolate para explorar duas texturas e intensidades." },
};

export default async function MusicConnect({ searchParams }: { searchParams: Promise<{ estado?: string }> }) {
  const id = await memberIdentity();
  const status = (await searchParams).estado;
  const db = getDb();
  const profile = id ? await db.query.members.findFirst({ where: eq(members.id, id) }) : undefined;
  const active = profile ? JSON.parse(profile.genres) as string[] : [];
  const agendaEditor = !!id && isAgendaEditor(id);
  const [directory, relations, upcoming, collection] = await Promise.all([
    profile && id ? db.query.members.findMany({ where: ne(members.id, id), columns: { id: true, name: true, field: true, intent: true, genres: true } }) : [],
    profile && id ? db.query.connections.findMany({ where: or(eq(connections.first, id), eq(connections.second, id)) }) : [],
    db.query.events.findMany({ where: gt(events.startsAt, new Date().toISOString()), orderBy: [asc(events.startsAt)], limit: 30 }),
    db.query.playlists.findMany({ limit: 100 }),
  ]);
  const byPerson = new Map(relations.map(connection => [connection.first === id ? connection.second : connection.first, connection]));
  const visibleContacts = new Map(await Promise.all(relations.filter(c => c.accepted && (c.first === id ? c.secondShares : c.firstShares))
    .map(async connection => {
      const person = connection.first === id ? connection.second : connection.first;
      const data = await db.query.members.findFirst({ where: eq(members.id, person), columns: { contact: true } });
      return [person, data?.contact] as const;
    })));
  const ranked = directory.map(person => {
    const preferences = JSON.parse(person.genres) as string[];
    const common = preferences.filter(genre => active.includes(genre));
    const shared = sharedIntents(profile?.intent ?? "", person.intent);
    const score = Math.round(100 * common.length / new Set([...active, ...preferences]).size);
    return { ...person, common, score, shared };
  }).sort((a, b) => b.score - a.score || a.name.localeCompare(b.name, "pt-BR"));
  const matches = ranked.filter(person => person.shared.length && !byPerson.has(person.id)).slice(0, 24);
  const network = ranked.filter(person => byPerson.has(person.id));
  const pairing = profile ? pairings[profile.taste] : undefined;

  return <main className="music-page" data-clarity-mask="true">
    <a className="skip-link" href="#music-main">Pular para o conteúdo</a>
    <SiteHeader />
    <section className="music-hero" id="music-main">
      <div>
        <p className="eyebrow">Dandalundê Music Connect · Pelotas, RS</p>
        <h1>Sabores que aproximam. <em>Músicas que conectam.</em></h1>
        <p>Conheça pessoas para trocar playlists, encontrar companhia para um show ou criar parcerias profissionais.</p>
        <div className="music-actions">
          {id ? <a className="button" href={profile ? "#conexoes" : "#perfil"}>{profile ? "Ver minhas conexões" : "Criar meu perfil"}</a> :
            <a className="button" href={chatGPTSignInPath(musicPath)} target="_top">Entrar com ChatGPT</a>}
          <a href="#playlists">Explorar playlists</a>
        </div>
      </div>
      <div className="music-record" aria-hidden="true"><div><img src="/logo-dandalunde.jpeg" alt="" /></div></div>
    </section>
    <nav className="music-nav" aria-label="Music Connect">
      <a href="#perfil">Meu perfil</a><a href="#conexoes">Conexões</a><a href="#sabores-connect">Sabores</a>
      <a href="#agenda">Agenda</a><a href="#playlists">Playlists</a><a href="#divulgar">QR Code</a>
    </nav>
    {status && Object.hasOwn(notices, status) && <p className="music-status" role="status">{notices[status]}</p>}
    <div className="music-content">
      <div className="music-columns">
        <section className="music-card" id="perfil">
          <p className="eyebrow">Seu ponto de partida</p><h2>Meu perfil</h2>
          {id ? <>
            <Form action="perfil">
              <label>Nome de exibição<input name="nome" autoComplete="name" maxLength={60} defaultValue={profile?.name} required /></label>
              <label>Profissão ou área de atuação (opcional)<input name="profissao" maxLength={80} defaultValue={profile?.field} /></label>
              <div className="music-fields">
                <label>Que tipo de conexão você procura?<select name="intencao" defaultValue={profile?.intent ?? ""} required><option value="" disabled>Escolha uma opção</option>{Object.entries(intentLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
                <label>O que você gosta de saborear?<select name="gosto" defaultValue={profile?.taste ?? "Equilíbrio"}>{tastes.map(taste => <option key={taste}>{taste}</option>)}</select></label>
              </div>
              <fieldset><legend>Escolha pelo menos um gênero musical</legend><div className="music-chips">{genres.map(genre =>
                <label key={genre}><input name="genero" type="checkbox" value={genre} defaultChecked={active.includes(genre)} />{genre}</label>)}</div></fieldset>
              <label>E-mail de contato (opcional)<input name="contato" autoComplete="email" type="email" maxLength={120} defaultValue={profile?.contact} /></label>
              <label className="music-check"><input name="consentimento" type="checkbox" value="sim" required />
                Concordo em mostrar meu nome, área (se informada), intenção de conexão e gêneros musicais a participantes cadastrados e usar esses dados para sugerir conexões.</label>
              <button className="button">{profile ? "Salvar perfil" : "Criar perfil"}</button>
            </Form>
            <details className="music-privacy"><summary>Privacidade e dados</summary>
              <p>A Dandalundê usa os dados do perfil para operar o Music Connect. Sua preferência gastronômica é privada. Seu e-mail só aparece para uma conexão aceita quando você o libera. É possível revogar esse acesso, mas a pessoa pode ter anotado o endereço.</p>
              <p>Ao excluir o perfil, você retira seu consentimento e remove os registros vinculados, incluindo solicitações e playlists enviadas. Para exercer outros direitos sobre seus dados, fale com a <a href="https://www.instagram.com/dandalundeconfeitaria/">Dandalundê</a>.</p>
              {profile && <Form action="excluir"><label className="music-check"><input name="confirmar" type="checkbox" value="sim" required />Confirmo a exclusão do meu perfil e dos dados vinculados.</label><button className="music-secondary">Excluir meu perfil</button></Form>}
              <p><a href={chatGPTSignOutPath(musicPath)} target="_top">Sair da conta</a></p>
            </details>
          </> : <p>Use sua conta ChatGPT para entrar e criar um perfil visível aos participantes cadastrados. Você escolhe se quer compartilhar o contato com cada conexão.</p>}
        </section>
        <section className="music-card music-tasting" id="sabores-connect">
          <p className="eyebrow">Para saborear</p><h2>{pairing?.name ?? "Uma pausa com sabor"}</h2>
          <p>{pairing?.description ?? "Indique sua preferência no perfil e encontre uma sugestão do cardápio da Dandalundê para acompanhar a escuta."}</p>
          {active.length > 0 && <p className="music-prompt">Para começar a conversa, compartilhe uma faixa de {active.join(" ou ")} que você gostaria de apresentar a alguém.</p>}
          <a href="/sabores">Conhecer os sabores da Dandalundê</a>
        </section>
      </div>

      <section className="music-card" id="conexoes">
        <p className="eyebrow">Conexões pessoais e profissionais</p><h2>Pessoas para conhecer</h2>
        <p>Veja pessoas abertas ao mesmo tipo de conexão. A afinidade musical é calculada pelos gêneros em comum.</p>
        {!profile ? <p>Crie seu perfil para ver a comunidade e enviar solicitações.</p> :
          <>
            {!matches.length && <p>Ainda não há novos perfis para sugerir. Compartilhe o convite com alguém que também goste de música.</p>}
            <div className="music-list">{matches.map(person => <article key={person.id}>
              <span className="music-score">{person.score}% de afinidade musical</span><h3>{person.name}</h3><p>{[person.field, intentLabels[person.intent]].filter(Boolean).join(" · ")}</p>
              <p>{person.common.length ? "Em comum: " + person.common.join(", ") : "Estilos diferentes para descobrir"}</p>
              <Form action="conectar">
                <input type="hidden" name="pessoa" value={person.id} />
                {person.shared.length === 1 ? <input type="hidden" name="intencao" value={person.shared[0]} /> :
                  <label>Intenção do convite<select name="intencao" defaultValue="" required><option value="" disabled>Escolha uma opção</option>{person.shared.map(intent => <option key={intent} value={intent}>{intentLabels[intent]}</option>)}</select></label>}
                <button className="music-secondary">{person.shared.length === 1 ? `Enviar convite ${person.shared[0]}` : "Enviar convite"}</button>
              </Form>
            </article>)}</div>
            <h3>Minhas solicitações e conexões</h3>
            {network.length === 0 && <p>Você ainda não tem conexões ou solicitações.</p>}
            <div className="music-list">{network.map(person => {
              const relation = byPerson.get(person.id)!;
              const shares = relation.first === id ? relation.firstShares : relation.secondShares;
              const contact = visibleContacts.get(person.id);
              return <article key={person.id}><h3>{person.name}</h3><p>{person.field && `${person.field} · `}Conexão {relation.intent}</p>
                <p>{relation.accepted ? "Conexão aceita" : relation.requester === id ? "Solicitação enviada" : "Solicitação recebida"}</p>
                {contact && <p>Contato autorizado: <a href={`mailto:${encodeURIComponent(contact)}`}>{contact}</a></p>}
                <div className="music-actions">
                  {!relation.accepted && relation.requester !== id && <Action action="aceitar" person={person.id} label="Aceitar conexão" />}
                  {relation.accepted && <Action action={shares ? "revogar" : "compartilhar"} person={person.id} label={shares ? "Revogar acesso ao meu e-mail" : "Compartilhar meu e-mail"} />}
                  <Action action="remover" person={person.id} label={relation.accepted ? "Desfazer conexão" : relation.requester === id ? "Cancelar solicitação" : "Recusar solicitação"} />
                </div>
              </article>;
            })}</div>
          </>}
      </section>

      <div className="music-columns">
        <section className="music-card" id="agenda">
          <p className="eyebrow">Encontros em Pelotas</p><h2>Agenda de networking</h2>
          {upcoming.length ? <div className="music-list">{upcoming.map(event => <article key={event.id}><h3>{event.title}</h3><time dateTime={event.startsAt}>{new Intl.DateTimeFormat("pt-BR", { dateStyle: "long", timeStyle: "short", timeZone: "America/Sao_Paulo" }).format(new Date(event.startsAt))}</time><p>{event.location}</p></article>)}</div> :
            <p>Ainda não há encontros confirmados.</p>}
          {agendaEditor && <Form action="evento"><label>Nome do evento<input name="titulo" maxLength={100} required /></label><label>Local<input name="local" maxLength={140} required /></label><label>Data e horário de Pelotas<input type="datetime-local" name="inicio" required /></label><button className="button">Publicar evento</button></Form>}
        </section>
        <section className="music-card" id="playlists">
          <p className="eyebrow">Escuta compartilhada</p><h2>Playlists da comunidade</h2>
          <p>Indique uma playlist pública do Spotify. Para contribuir com faixas em uma playlist colaborativa, abra o Spotify e peça acesso ao responsável.</p>
          {collection.length ? <ul className="music-playlists">{collection.map(item => <li key={item.id}><a href={item.url} target="_blank" rel="noopener noreferrer nofollow ugc">{item.title} · Abrir no Spotify</a>{item.owner === id && <Form action="remover-playlist"><input type="hidden" name="id" value={item.id} /><button className="music-secondary">Remover</button></Form>}</li>)}</ul> :
            <p>A coleção começa com a primeira indicação da comunidade.</p>}
          {profile && <Form action="playlist">
            <label>Nome da playlist<input name="titulo" maxLength={80} required /></label>
            <label>Link público do Spotify<input name="url" type="url" maxLength={400} placeholder="https://open.spotify.com/playlist/…" required /></label>
            <button className="button">Indicar playlist</button>
          </Form>}
          <p><a href="https://open.spotify.com/search" target="_blank" rel="noopener noreferrer">Buscar playlists no Spotify</a></p>
        </section>
      </div>
      <section className="music-card music-qr" id="divulgar">
        <div><p className="eyebrow">Convite nas embalagens</p><h2>Leve uma boa conversa adiante</h2><p>Escaneie para abrir o Music Connect ou baixe o arquivo vetorial para imprimir.</p><a className="button" href="/music-connect-qr.svg" download="dandalunde-music-connect.svg">Baixar QR Code em SVG</a></div>
        <img src="/music-connect-qr.svg" width="168" height="168" alt="QR Code que abre Dandalundê Music Connect" />
      </section>
    </div>
    <SiteFooter />
  </main>;
}
