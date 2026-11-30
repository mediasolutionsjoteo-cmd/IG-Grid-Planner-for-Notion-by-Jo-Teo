import { addReview, openScope, json } from '../../lib/notion.js';

const ID = /^[0-9a-f-]{32,36}$/i;

// Client review: approve / revise / comment on one post. Saved as a Notion comment on that page.
export async function onRequestPost({ request, env }) {
  try {
    const sc = await openScope(request, env);
    if (!sc) return json({ error: 'This link is missing its key.' }, 401);
    const { id, action, text } = await request.json();
    if (!ID.test(id || '')) return json({ error: 'Bad request' }, 400);
    // No name box: the link decides the label (client link = "Client", team link = "Team").
    const name = sc.role === 'client' ? 'Client' : 'Team';
    return json({ ok: true, comment: await addReview(sc.env, id, action, name, text) });
  } catch (err) {
    return json({ error: err.message }, 400);
  }
}
