// IG Grid Planner: Cloudflare Worker entry.
// Static files (the grid page) come from ./public; /api/* talks to your Notion.
import * as posts from '../functions/api/posts.js';
import * as media from '../functions/api/media.js';
import * as comments from '../functions/api/comments.js';
import * as review from '../functions/api/review.js';
import * as reorder from '../functions/api/reorder.js';
import * as swap from '../functions/api/swap.js';
import * as clients from '../functions/api/clients.js';
import * as pin from '../functions/api/pin.js';

const routes = {
  '/api/posts': posts,
  '/api/media': media,
  '/api/comments': comments,
  '/api/review': review,
  '/api/reorder': reorder,
  '/api/swap': swap,
  '/api/clients': clients,
  '/api/pin': pin,
};

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    const route = routes[pathname];
    if (route) {
      const handler = request.method === 'GET' ? route.onRequestGet : request.method === 'POST' ? route.onRequestPost : null;
      if (!handler) return new Response('Method not allowed', { status: 405 });
      return handler({ request, env });
    }
    return env.ASSETS.fetch(request);
  },
};
