// Shared Notion helpers for the IG Grid widget (Cloudflare Pages Functions + local dev.js).
// Needs env.NOTION_TOKEN (a Notion "internal connection" secret). Optional env.NOTION_DB, env.WIDGET_KEY.

const NOTION_VERSION = '2022-06-28';
// Works with any Notion database: columns are found by type/name, not by exact name.
//   Date      = first Date column        Status = Status column (or select named like "status")
//   Caption   = text column named like "caption"   Type / Pillar = selects named like "type" / "pillar"
// Pages whose status is an idea/draft/backlog (or matches env.HIDE_STATUS, comma list) stay out of the grid.
const DEFAULT_DB = ''; // the content database is found inside your My Brand page (or set NOTION_DB)
// Ideas are shown too: in Jo & Teo's workflow the client checks ideas in the grid.
const HIDE = (env) => (env.HIDE_STATUS || 'Backlog,Draft,Archived').split(',').map((x) => x.trim().toLowerCase());

const dbId = (env) => (env.NOTION_DB || DEFAULT_DB).replace(/-/g, '');
const norm = (id) => String(id || '').replace(/-/g, '');

export function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}

// ---- Access ----
// Team link:   ?k=WIDGET_KEY[&c=<client page id>]  -> owner (can also drag to swap dates, sees all clients)
// Client link: ?c=<client page id>&s=<signature>   -> client of that one client only (view, approve, comment)
//              The signature is an HMAC of the client id with CLIENT_KEY, so a client cannot open another client.
// Old client link ?k=CLIENT_KEY (no c) still opens the default database.
// With no WIDGET_KEY set (local dev) everyone is owner.
// PROFILE_DB = the link of your My Profile table (one row = you). CLIENTS_DB works too (one row per client).
const clientsDb = (env) => id32(env.PROFILE_DB || env.CLIENTS_DB || '') || '';
// The Notion id in a link or id: 32 hex chars, or a dashed UUID, not glued to other hex letters
// (so 'My-Profile-1a2b...' gives 1a2b..., not 'e1a2b...').
export const id32 = (s) => { const m = String(s || '').match(/(?<![0-9a-f])([0-9a-f]{32}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})(?![0-9a-f])/i); return m ? m[1].replace(/-/g, '').toLowerCase() : null; };

async function hmac(secret, msg) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(msg));
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, '0')).join('').slice(0, 32);
}
export const clientSig = (env, clientId) => hmac(env.CLIENT_KEY || env.WIDGET_KEY || 'local-dev', 'client:' + id32(clientId));

export async function resolveAccess(request, env) {
  const q = new URL(request.url).searchParams;
  const k = q.get('k') || '', s = q.get('s') || '', c = id32(q.get('c'));
  let role = null;
  // The kit never runs without a password, so a forgotten WIDGET_KEY can never make the grid public.
  if (!env.WIDGET_KEY) throw new Error('WIDGET_KEY is not set. Add a password in Cloudflare (Settings > Variables and Secrets).');
  if (k && k === env.WIDGET_KEY) role = 'owner';
  else if (c && s && s === (await clientSig(env, c))) role = 'client';
  else if (!c && k && env.CLIENT_KEY && k === env.CLIENT_KEY) role = 'client';
  return role ? { role, clientId: c } : null;
}

// Kept for older callers: just the role.
export async function checkKey(request, env) {
  return (await resolveAccess(request, env))?.role || null;
}

async function notion(env, path, { method = 'GET', body } = {}) {
  if (!env.NOTION_TOKEN) throw new Error('NOTION_TOKEN is not set');
  for (let attempt = 0; attempt < 4; attempt++) {
    const r = await fetch('https://api.notion.com/v1' + path, {
      method,
      headers: {
        Authorization: 'Bearer ' + env.NOTION_TOKEN,
        'Notion-Version': NOTION_VERSION,
        'Content-Type': 'application/json',
      },
      body: body ? JSON.stringify(body) : undefined,
    });
    if (r.status === 429) { await new Promise((res) => setTimeout(res, 600 * (attempt + 1))); continue; }
    const j = await r.json().catch(() => ({}));
    if (!r.ok) {
      if (r.status === 404 || r.status === 403) throw new Error('Notion cannot see the database. Share it with the connection (... > Connections).');
      if (r.status === 401) throw new Error('The Notion key is wrong or was removed.');
      throw new Error(j.message || 'Notion error ' + r.status);
    }
    return j;
  }
  throw new Error('Notion is busy, try again in a minute.');
}

const plain = (rt) => (rt || []).map((t) => t.plain_text).join('');
const fileUrl = (f) => (f && (f.type === 'external' ? f.external?.url : f.file?.url)) || null;

const findProp = (pr, types, re) => {
  const e = Object.entries(pr);
  return (re && e.find(([k, v]) => types.includes(v.type) && re.test(k.trim()))) || (!re && e.find(([, v]) => types.includes(v.type))) || null;
};
const val = (v) => !v ? null : v.type === 'status' ? v.status?.name : v.type === 'select' ? v.select?.name
  : v.type === 'multi_select' ? v.multi_select?.[0]?.name : v.type === 'rich_text' ? plain(v.rich_text) : null;
function dateProp(pr) { return findProp(pr, ['date'], /^(post(ing)?\s*)?date|publish|schedule/i) || findProp(pr, ['date']); }

function mapPage(p) {
  const pr = p.properties || {};
  const title = Object.values(pr).find((x) => x.type === 'title');
  const status = findProp(pr, ['status']) || findProp(pr, ['select'], /status|stage/i);
  return {
    id: p.id,
    url: p.url,
    name: plain(title?.title) || 'Untitled',
    caption: val(findProp(pr, ['rich_text'], /caption|copy/i)?.[1]) || '',
    date: dateProp(pr)?.[1]?.date?.start || null,
    status: val(status?.[1]),
    type: val(findProp(pr, ['select', 'multi_select'], /type|format/i)?.[1]),
    pillar: val(findProp(pr, ['select', 'multi_select'], /pillar|category/i)?.[1]),
    created: p.created_time,
    // "Pinned" checkbox: up to 3 posts stay at the top of the grid, like Instagram pins.
    pinned: !!findProp(pr, ['checkbox'], /pin/i)?.[1]?.checkbox,
    // "Pin Order" number: 1 = pinned first, so it stays first in the grid; later pins go after it.
    pinOrder: findProp(pr, ['number'], /pin/i)?.[1]?.number ?? null,
    // "Approval" select (Waiting for review / Approved / Needs revision): null when the column does not exist.
    approval: (() => { const a = findProp(pr, ['select'], /approv/i); return a ? (a[1].select?.name || '') : null; })(),
    cover: fileUrl(p.cover),
    // "Reel Cover" upload field (reels only); wins over the page cover.
    reelCover: (findProp(pr, ['files'], /cover|thumb/i)?.[1]?.files || []).map(fileUrl).find(Boolean) || null,
    // "Slides" upload field (files): carousel slides / static photo / reel video, in upload order.
    slides: (findProp(pr, ['files'], /slide|media|post/i)?.[1]?.files || [])
      .map((f) => ({ kind: [fileUrl(f), f.name].some((s) => /\.(mp4|mov|webm|m4v)(\?|#|$)/i.test(s || '')) ? 'video' : 'image', url: fileUrl(f) }))
      .filter((m) => m.url),
  };
}

// Photos and videos dropped inside the card body (in order) = the post's slides.
// Also looks inside side-by-side columns, toggles, callouts and quotes (photos placed next to each other).
const CONTAINERS = new Set(['column_list', 'column', 'toggle', 'callout', 'quote', 'synced_block']);
async function pageMedia(env, blockId, depth = 0, out = []) {
  let cursor;
  do {
    const j = await notion(env, `/blocks/${blockId}/children?page_size=100${cursor ? '&start_cursor=' + cursor : ''}`);
    for (const b of j.results) {
      if (out.length >= 20) break;
      if (b.type === 'image') { const u = fileUrl(b.image); if (u) out.push({ kind: 'image', url: u }); }
      else if (b.type === 'video') { const u = fileUrl(b.video); if (u) out.push({ kind: 'video', url: u }); }
      else if (b.type === 'file' && /\.(mp4|mov|webm)(\?|$)/i.test(fileUrl(b.file) || '')) out.push({ kind: 'video', url: fileUrl(b.file) });
      else if (b.has_children && CONTAINERS.has(b.type) && depth < 3) await pageMedia(env, b.id, depth + 1, out);
    }
    cursor = j.has_more ? j.next_cursor : null;
  } while (cursor && out.length < 20);
  return out;
}

// ---- Client review (stored as Notion page comments, so no new columns are needed) ----
// A widget comment looks like: "[Approved] Maria: Looks good!" / "[Needs revision] Maria: ..." / "[Comment] Maria: ..."
const TAGS = { approve: 'Approved', revise: 'Needs revision', comment: 'Comment' };
const TAG_RE = /^\[(Approved|Needs revision|Comment)\]\s*([^:\n]{0,60}):\s?([\s\S]*)$/;

export function parseComment(text, created) {
  const m = String(text || '').match(TAG_RE);
  if (m) return { tag: m[1], name: m[2].trim() || 'Client', text: m[3].trim(), created };
  return { tag: 'Note', name: 'Team', text: String(text || '').trim(), created };
}
export function reviewState(comments) {
  for (let i = comments.length - 1; i >= 0; i--) {
    if (comments[i].tag === 'Approved') return 'approved';
    if (comments[i].tag === 'Needs revision') return 'revise';
  }
  return null;
}

async function pageComments(env, pageId) {
  const out = [];
  let cursor;
  do {
    const j = await notion(env, `/comments?block_id=${pageId}&page_size=100${cursor ? '&start_cursor=' + cursor : ''}`);
    for (const c of j.results) out.push(parseComment(plain(c.rich_text), c.created_time));
    cursor = j.has_more ? j.next_cursor : null;
  } while (cursor && out.length < 200);
  return out.sort((a, b) => a.created.localeCompare(b.created));
}

async function assertInDb(env, pageId) {
  const p = await notion(env, `/pages/${pageId}`);
  if (norm(p.parent?.database_id) !== dbId(env)) throw new Error('That page is not in the connected database.');
  return p;
}

export async function addReview(env, pageId, action, name, text) {
  const tag = TAGS[action];
  if (!tag) throw new Error('Unknown action');
  name = String(name || 'Client').replace(/[[\]:\n]/g, ' ').trim().slice(0, 60) || 'Client';
  text = String(text || '').trim().slice(0, 1800);
  if (action !== 'approve' && !text) throw new Error('Please write a comment.');
  const page = await assertInDb(env, pageId);
  const content = `[${tag}] ${name}: ${text}`;
  const c = await notion(env, '/comments', { method: 'POST', body: { parent: { page_id: pageId }, rich_text: [{ type: 'text', text: { content } }] } });
  // Move the card on the board: Status -> "Approved" / "Needs Revision" (when those options exist).
  if (action !== 'comment') {
    const pr = page.properties || {};
    const st = findProp(pr, ['status']);
    const ap = findProp(pr, ['select'], /approv/i);
    try {
      if (st) await notion(env, `/pages/${pageId}`, { method: 'PATCH', body: { properties: { [st[0]]: { status: { name: action === 'approve' ? 'Approved' : 'Needs Revision' } } } } });
      else if (ap) await notion(env, `/pages/${pageId}`, { method: 'PATCH', body: { properties: { [ap[0]]: { select: { name: action === 'approve' ? 'Approved' : 'Needs revision' } } } } });
    } catch { /* this database has no Approved / Needs Revision option: the comment is still saved */ }
  }
  return parseComment(content, c.created_time || new Date().toISOString());
}

async function pool(items, n, fn) {
  const res = new Array(items.length);
  let i = 0;
  await Promise.all(Array.from({ length: Math.min(n, items.length) }, async () => {
    while (i < items.length) { const k = i++; res[k] = await fn(items[k]).catch(() => []); }
  }));
  return res;
}

// ---- Posts ----
// Cloudflare's free plan allows 50 Notion calls per request, so the grid loads in steps:
//   /api/posts    = the list only (1-2 calls, up to 150 posts)
//   /api/media    = photos/videos for a batch of up to 8 posts
//   /api/comments = the comments of one post, when it is opened
// Each post carries a signed token so /api/media and /api/comments only open posts from this grid.
export const MAX_POSTS = 150;
export const MEDIA_BATCH = 8; // up to ~4 Notion calls per post when photos sit in columns: 8 x 4 < 50
export const postToken = (env, scope, id) => hmac(env.CLIENT_KEY || env.WIDGET_KEY || 'local-dev', `post:${scope}:${id32(id)}`).then((h) => h.slice(0, 24));

export async function getPosts(env, scope = 'default') {
  const pages = [];
  let cursor;
  do {
    const j = await notion(env, `/databases/${dbId(env)}/query`, {
      method: 'POST',
      body: { page_size: 100, start_cursor: cursor, sorts: [{ timestamp: 'created_time', direction: 'descending' }] },
    });
    pages.push(...j.results);
    cursor = j.has_more ? j.next_cursor : undefined;
  } while (cursor && pages.length < 300);

  const hide = HIDE(env);
  // Cards without a Date stay out of the grid until they are planned.
  const posts = pages.map(mapPage).filter((p) => p.date && !hide.includes(String(p.status || '').toLowerCase()))
    .sort((a, b) => (a.date && b.date ? b.date.localeCompare(a.date) : a.date ? -1 : b.date ? 1 : 0))
    .slice(0, MAX_POSTS);
  for (const p of posts) {
    p.t = await postToken(env, scope, p.id);
    // Files uploaded in a Slides field come with the list; otherwise /api/media opens the card body.
    p.media = p.slides;
    p.mediaLoaded = p.slides.length > 0;
    delete p.slides;
    // Review badge follows the Status column (Approved / Needs Revision), so moving a card on the board updates it.
    const st = String(p.status || '').toLowerCase();
    if (st === 'approved') p.review = 'approved';
    else if (/revision/.test(st)) p.review = 'revise';
    else if (p.approval) p.review = /approved/i.test(p.approval) ? 'approved' : /revision/i.test(p.approval) ? 'revise' : null;
    else p.review = null;
    delete p.approval;
  }
  return posts;
}

async function checkTokens(env, scope, items) {
  for (const it of items) {
    if (!it.t || it.t !== (await postToken(env, scope, it.id))) throw new Error('Unknown post.');
  }
}

export async function getMediaBatch(env, scope, items) {
  await checkTokens(env, scope, items);
  const media = await pool(items, 3, (it) => pageMedia(env, it.id));
  const out = {};
  items.forEach((it, k) => { out[id32(it.id)] = media[k] || []; });
  return out;
}

export async function getPostComments(env, scope, item) {
  await checkTokens(env, scope, [item]);
  return pageComments(env, item.id);
}

// ---- Clients (IG Grid Clients database: one row per client) ----
// Columns: Client (title), IG Handle, Display Name, Category, Bio, Website, Profile Photo (file), Content Database (link).
// Highlights = photos inside the client's row page; the caption under each photo is the highlight name.
export async function getClient(env, clientId) {
  const p = await notion(env, `/pages/${clientId}`);
  if (norm(p.parent?.database_id) !== clientsDb(env)) throw new Error('That client is not in the IG Grid Clients database.');
  const pr = p.properties || {};
  const txt = (n) => plain(pr[n]?.rich_text).trim();
  const name = plain(Object.values(pr).find((x) => x.type === 'title')?.title) || 'Client';
  const avatar = (pr['Profile Photo']?.files || []).map(fileUrl).find(Boolean) || '';
  // Highlights: a "Highlights" table inside the client's page (Name, Cover, Stories, Order).
  // Older pages: plain photos in the page, the caption = the highlight name.
  const highlights = [];
  const blocks = await notion(env, `/blocks/${clientId}/children?page_size=100`);
  const hlDb = blocks.results.find((b) => b.type === 'child_database' && /highlight/i.test(b.child_database?.title || ''));  if (hlDb) {
    const q = await notion(env, `/databases/${hlDb.id}/query`, {
      method: 'POST', body: { page_size: 50, sorts: [{ timestamp: 'created_time', direction: 'ascending' }] },
    });
    const kind = (f) => (/\.(mp4|mov|webm|m4v)(\?|$)/i.test(fileUrl(f) || '') ? 'video' : 'image');
    q.results
      .map((p) => {
        const pr = p.properties || {};
        const files = (n) => (Object.entries(pr).find(([k, v]) => v.type === 'files' && k.toLowerCase() === n)?.[1]?.files || []);
        const order = Object.values(pr).find((v) => v.type === 'number')?.number;
        const stories = files('stories').map((f) => ({ kind: kind(f), url: fileUrl(f) })).filter((s) => s.url);
        const cover = files('cover').map(fileUrl).find(Boolean) || stories.find((s) => s.kind === 'image')?.url || '';
        return { label: plain(Object.values(pr).find((v) => v.type === 'title')?.title) || 'Highlight', image: cover, stories, order: order ?? 999 };
      })
      .filter((h) => h.image || h.stories.length)
      .sort((a, b) => a.order - b.order)
      .forEach(({ order, ...h }) => highlights.push(h));
  } else {
    for (const b of blocks.results) {
      if (b.type === 'image') { const u = fileUrl(b.image); if (u) highlights.push({ label: plain(b.image.caption).trim() || 'Highlight', image: u, stories: [{ kind: 'image', url: u }] }); }
    }
  }
  const site = pr.Website?.url || '';
  // Followers / Following: text or number columns, shown as typed (e.g. 12.5K).
  const stat = (re) => {
    const e = Object.entries(pr).find(([k]) => re.test(k.trim()));
    if (!e) return '';
    const v = e[1];
    return v.type === 'number' ? (v.number == null ? '' : String(v.number)) : plain(v.rich_text || v.title).trim();
  };
  // The client's content calendar = the first real database inside their page (also inside columns)
  // that has a Date column. Falls back to the "Content Database" link field.
  const innerDb = await findContentDb(env, blocks.results);
  return {
    name,
    db: innerDb || id32(pr['Content Database']?.url),
    profile: {
      handle: txt('IG Handle').replace(/^@/, '') || name.toLowerCase().replace(/[^a-z0-9._]+/g, ''),
      name: txt('Display Name') || name,
      category: txt('Category'),
      // Bio = one box, typed like Instagram: line breaks, spaces, @, # and links are kept as typed.
      bio: (() => { const b = plain(pr.Bio?.rich_text).replace(/\s+$/, '').replace(/^\n+/, ''); return b ? b.split('\n') : []; })(),
      followers: stat(/^followers?$/i),
      following: stat(/^following$/i),
      link: site.replace(/^https?:\/\//, '').replace(/\/$/, ''),
      avatar,
      avatarText: '',
      highlights,
    },
  };
}

async function findContentDb(env, topBlocks) {
  const cands = [];
  const walk = async (list, depth) => {
    for (const b of list) {
      if (b.type === 'child_database' && !/highlight/i.test(b.child_database?.title || '')) cands.push(b.id);
      else if (b.has_children && (b.type === 'column_list' || b.type === 'column') && depth < 3) {
        const j = await notion(env, `/blocks/${b.id}/children?page_size=100`);
        await walk(j.results, depth + 1);
      }
    }
  };
  await walk(topBlocks, 0);
  for (const id of cands) {
    try {
      const d = await notion(env, `/databases/${id}`);
      if (Object.values(d.properties || {}).some((p) => p.type === 'date')) return id32(d.id);
    } catch { /* linked views cannot be read through the API: skip */ }
  }
  return null;
}

export async function listClients(env) {
  const j = await notion(env, `/databases/${clientsDb(env)}/query`, {
    method: 'POST', body: { page_size: 100, sorts: [{ timestamp: 'created_time', direction: 'ascending' }] },
  });
  return j.results
    .map((p) => ({ id: id32(p.id), name: plain(Object.values(p.properties || {}).find((x) => x.type === 'title')?.title) || 'Client' }))
    .filter((c) => !c.name.startsWith('_')); // "_..." rows are templates
}

// PROFILE_DB may be the link of the My Profile table OR of the page that holds it
// (Notion's "Copy link" can give either). Returns the table id.
async function resolveProfileDb(env) {
  const id = clientsDb(env);
  if (!id) return '';
  try {
    await notion(env, `/databases/${id}`);
    return id;
  } catch (first) {
    // Not a table: look inside that page (and its columns) for a table named like "profile", else the first table.
    let blocks;
    try { blocks = (await notion(env, `/blocks/${id}/children?page_size=100`)).results; } catch { throw first; }
    const found = [];
    const walk = async (list, depth) => {
      for (const b of list) {
        if (b.type === 'child_database') found.push({ id: id32(b.id), title: b.child_database?.title || '' });
        else if (b.has_children && (b.type === 'column_list' || b.type === 'column') && depth < 2) {
          await walk((await notion(env, `/blocks/${b.id}/children?page_size=100`)).results, depth + 1);
        }
      }
    };
    await walk(blocks, 0);
    const pick = found.find((d) => /profile|client/i.test(d.title)) || found[0];
    if (!pick) throw new Error('PROFILE_DB should be the link of your My Profile table. Copy it again (Step 5).');
    return pick.id;
  }
}

// Works out what one request may see: role, which client, which content database, and the profile.
export async function openScope(request, env) {
  const acc = await resolveAccess(request, env);
  if (!acc) return null;
  if (clientsDb(env)) env = { ...env, PROFILE_DB: await resolveProfileDb(env), CLIENTS_DB: '' };
  if (!acc.clientId) {
    // Solo mode: no client in the link = the first row of My Profile.
    if (!clientsDb(env)) throw new Error('PROFILE_DB is not set. Add the link of your My Profile table in Cloudflare (Settings > Variables).');
    const first = (await listClients(env))[0];
    if (!first) throw new Error('Your My Profile table is empty. Add one row for your brand.');
    acc.clientId = first.id;
    acc.solo = true;
  }
  const c = await getClient(env, acc.clientId);
  if (!c.db) throw new Error(`No Content Bank found inside "${c.name}". Keep the Content Bank table inside that page and check the connection has access.`);
  return { ...acc, env: { ...env, NOTION_DB: c.db }, profile: c.profile, client: { id: acc.clientId, name: c.name } };
}

// Set the Date of several cards (drag-to-rearrange). Every page must be in the connected database.
export async function setDates(env, changes) {
  let key = null;
  for (const c of changes) { // check every page first, so nothing is half-saved on a bad id
    const p = await notion(env, `/pages/${c.id}`);
    if (norm(p.parent?.database_id) !== dbId(env)) throw new Error('That page is not in the connected database.');
    key = key || dateProp(p.properties || {})?.[0];
  }
  if (!key) throw new Error('This database has no Date column.');
  for (const c of changes) {
    await notion(env, `/pages/${c.id}`, { method: 'PATCH', body: { properties: { [key]: { date: c.date ? { start: c.date } : null } } } });
  }
}

// Swap the Date of two Content Bank cards (drag one post onto another in the grid).
export async function swapDates(env, a, b) {
  const [pa, pb] = await Promise.all([notion(env, `/pages/${a}`), notion(env, `/pages/${b}`)]);
  for (const p of [pa, pb]) {
    if (norm(p.parent?.database_id) !== dbId(env)) throw new Error('That page is not in the connected database.');
  }
  const dp = dateProp(pa.properties || {});
  if (!dp) throw new Error('This database has no Date column.');
  const key = dp[0];
  const da = pa.properties[key]?.date || null;
  const db = pb.properties[key]?.date || null;
  const d = (x) => (x ? { start: x.start, end: x.end || null } : null);
  await notion(env, `/pages/${a}`, { method: 'PATCH', body: { properties: { [key]: { date: d(db) } } } });
  await notion(env, `/pages/${b}`, { method: 'PATCH', body: { properties: { [key]: { date: d(da) } } } });
  return { a: db?.start || null, b: da?.start || null };
}

// Pin or unpin a post (team only). Up to MAX_PINS pinned posts per grid, like Instagram.
// Uses the database's "Pinned" checkbox and adds that column the first time someone pins.
export const MAX_PINS = 3;
export async function setPinned(env, id, on) {
  const p = await notion(env, `/pages/${id}`);
  if (norm(p.parent?.database_id) !== dbId(env)) throw new Error('That page is not in the connected database.');
  let key = findProp(p.properties || {}, ['checkbox'], /pin/i)?.[0];
  // "Pin Order" (number) keeps the order posts were pinned in: first pinned = first in the grid.
  let orderKey = findProp(p.properties || {}, ['number'], /pin/i)?.[0];
  if (!key && !on) return;
  if (!key || (!orderKey && on)) {
    const add = {};
    if (!key) { key = 'Pinned'; add[key] = { checkbox: {} }; }
    if (!orderKey) { orderKey = 'Pin Order'; add[orderKey] = { number: {} }; }
    await notion(env, `/databases/${dbId(env)}`, { method: 'PATCH', body: { properties: add } });
  }
  const props = { [key]: { checkbox: !!on } };
  if (on) {
    const j = await notion(env, `/databases/${dbId(env)}/query`, {
      method: 'POST', body: { page_size: 10, filter: { property: key, checkbox: { equals: true } } },
    });
    const others = j.results.filter((x) => norm(x.id) !== norm(id) && !x.archived && !x.in_trash);
    if (others.length >= MAX_PINS) throw new Error(`You can pin up to ${MAX_PINS} posts. Unpin one first.`);
    const last = Math.max(0, ...others.map((x) => x.properties?.[orderKey]?.number || 0));
    props[orderKey] = { number: last + 1 };
  } else if (orderKey) {
    props[orderKey] = { number: null };
  }
  await notion(env, `/pages/${id}`, { method: 'PATCH', body: { properties: props } });
  return props[orderKey]?.number ?? null;
}
