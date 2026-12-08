import type { APIRoute } from 'astro';
import { events } from '../../../data/content';
import { buildIcs, type IcsEvent } from '../../../lib/ics';

export function getStaticPaths() {
  return events.map((event) => ({
    params: { slug: event.slug },
    props: { event },
  }));
}

export const GET: APIRoute = ({ props, site }) => {
  const event = props.event as IcsEvent;
  const body = buildIcs([event], {
    calendarName: 'Campaign calendar',
    baseUrl: (site ?? new URL('https://moncandidat.fr')).href,
  });
  return new Response(body, {
    headers: { 'content-type': 'text/calendar; charset=utf-8' },
  });
};
