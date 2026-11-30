import { getPostComments, resolveAccess, json } from '../../lib/notion.js';

// Comments of one post, loaded when the post is opened: GET ?id=&t=
export async function onRequestGet({ request, env }) {
  try {
    const acc = await resolveAccess(request, env);
    if (!acc) return json({ error: 'This link is missing its key.' }, 401);
    const q = new URL(request.url).searchParams;
    const comments = await getPostComments(env, acc.clientId || 'default', { id: q.get('id') || '', t: q.get('pt') || '' });
    return json({ comments });
  } catch (err) {
    return json({ error: err.message }, err.message === 'Unknown post.' ? 403 : 500);
  }
}
