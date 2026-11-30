import { setDates, openScope, json } from '../../lib/notion.js';

const ID = /^[0-9a-f-]{32,36}$/i;
const DATE = /^\d{4}-\d{2}-\d{2}(T[\d:.]+([+-]\d{2}:\d{2}|Z)?)?$/;

// Team only: drag a post to a new spot in the grid = several posts get new dates.
export async function onRequestPost({ request, env }) {
  try {
    const sc = await openScope(request, env);
    if (!sc) return json({ error: 'This link is missing its key.' }, 401);
    if (sc.role !== 'owner') return json({ error: 'Only the team link can move posts.' }, 403);
    const { changes } = await request.json();
    if (!Array.isArray(changes) || !changes.length || changes.length > 60) return json({ error: 'Bad request' }, 400);
    for (const c of changes) {
      if (!ID.test(c.id || '') || (c.date !== null && !DATE.test(c.date || ''))) return json({ error: 'Bad request' }, 400);
    }
    await setDates(sc.env, changes);
    return json({ ok: true });
  } catch (err) {
    return json({ error: err.message }, 500);
  }
}
