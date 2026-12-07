import type { APIRoute } from 'astro';
import { buildEnSearchIndex } from '../../utils/enSearchData';

export const GET: APIRoute = () => {
  const index = buildEnSearchIndex();
  return new Response(JSON.stringify(index), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
