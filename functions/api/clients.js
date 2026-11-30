import { listClients, clientSig, resolveAccess, json } from '../../lib/notion.js';

// Team only: list of clients from IG Grid Clients, with each client's team embed link and client link.
export async function onRequestGet({ request, env }) {
  try {
    const acc = await resolveAccess(request, env);
    if (!acc || acc.role !== 'owner') return json({ error: 'Team link only.' }, 403);
    const origin = new URL(request.url).origin;
    const k = encodeURIComponent(env.WIDGET_KEY || '');
    const clients = await listClients(env);
    for (const c of clients) {
      c.teamLink = `${origin}/?k=${k}&c=${c.id}`;
      c.clientLink = `${origin}/?c=${c.id}&s=${await clientSig(env, c.id)}`;
    }
    return json({ clients });
  } catch (err) {
    return json({ error: err.message }, 500);
  }
}
