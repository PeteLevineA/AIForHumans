import { entries } from '../../lib/record.js';
import { entryImage, icon, siteImage } from '../../lib/share.js';

export const getStaticPaths = () => [
  { params: { name: 'site' }, props: { draw: siteImage } },
  { params: { name: 'icon' }, props: { draw: icon } },
  ...entries().map((entry) => ({ params: { name: entry.slug }, props: { draw: () => entryImage(entry) } })),
];

export const GET = async ({ props }) => new Response(await props.draw(), { headers: { 'Content-Type': 'image/png' } });
