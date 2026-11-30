import { swapDates, openScope, json } from '../../lib/notion.js';

const ID = /^[0-9a-f-]{32,36}$/i;

// Owner only: drag one post onto another = swap their Dates.
export async function onRequestPost({ request, env }) {
  try {
    const sc = await openScope(request, env);
    if (!sc) return json({ error: 'This link is missing its key.' }, 401);
    if (sc.role !== 'owner') return json({ error: 'Only the team link can move posts.' }, 403);
    const { a, b } = await request.json();
    if (!ID.test(a || '') || !ID.test(b || '') || a === b) return json({ error: 'Bad request' }, 400);
    return json({ ok: true, dates: await swapDates(sc.env, a, b) });
  } catch (err) {
    return json({ error: err.message }, 500);
  }
}
