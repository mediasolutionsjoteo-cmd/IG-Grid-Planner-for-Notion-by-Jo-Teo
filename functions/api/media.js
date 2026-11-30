import { getMediaBatch, resolveAccess, MEDIA_BATCH, json } from '../../lib/notion.js';

// Photos / videos for a batch of posts: POST { items: [{ id, t }] } (t = the post token from /api/posts).
export async function onRequestPost({ request, env }) {
  try {
    const acc = await resolveAccess(request, env);
    if (!acc) return json({ error: 'This link is missing its key.' }, 401);
    const { items } = await request.json();
    if (!Array.isArray(items) || !items.length || items.length > MEDIA_BATCH) return json({ error: 'Bad request' }, 400);
    return json({ media: await getMediaBatch(env, acc.clientId || 'default', items) });
  } catch (err) {
    return json({ error: err.message }, err.message === 'Unknown post.' ? 403 : 500);
  }
}
