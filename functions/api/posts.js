import { getPosts, openScope, json } from '../../lib/notion.js';

// The grid list (no photos or comments yet: those load in small batches, see media.js / comments.js).
export async function onRequestGet({ request, env }) {
  try {
    const sc = await openScope(request, env);
    if (!sc) return json({ error: 'This link is missing its key.' }, 401);
    // Post tokens are tied to the client in the link (or "default" in solo mode, where the link has no client).
    const scope = new URL(request.url).searchParams.get('c') ? sc.clientId : 'default';
    const posts = await getPosts(sc.env, scope);
    return json({ posts, role: sc.role, profile: sc.profile, client: sc.solo ? null : sc.client, updated: new Date().toISOString() });
  } catch (err) {
    return json({ error: err.message }, 500);
  }
}
