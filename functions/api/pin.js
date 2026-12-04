import { setPinned, openScope, json } from '../../lib/notion.js';

const ID = /^[0-9a-f-]{32,36}$/i;

// Team only: pin or unpin a post (up to 3 stay at the top of the grid).
export async function onRequestPost({ request, env }) {
  try {
    const sc = await openScope(request, env);
    if (!sc) return json({ error: 'This link is missing its key.' }, 401);
    if (sc.role !== 'owner') return json({ error: 'Only the team link can pin posts.' }, 403);
    const { id, pinned } = await request.json();
    if (!ID.test(id || '') || typeof pinned !== 'boolean') return json({ error: 'Bad request' }, 400);
    await setPinned(sc.env, id, pinned);
    return json({ ok: true });
  } catch (err) {
    return json({ error: err.message }, err.message.startsWith('You can pin') ? 409 : 500);
  }
}
