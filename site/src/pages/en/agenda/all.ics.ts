import type { APIRoute } from 'astro';
import { events } from '../../../data/content';
import { buildIcs } from '../../../lib/ics';

export const GET: APIRoute = ({ site }) => {
  const base = (site ?? new URL('https://moncandidat.fr')).href;
  const body = buildIcs(events, { calendarName: 'Campaign calendar', baseUrl: base });
  return new Response(body, { headers: { 'content-type': 'text/calendar; charset=utf-8' } });
};
