// Publishes each entry's CSV and SVG files unchanged, at the same path as in the repository.
import { dataFiles } from '../../../../lib/record.js';

export const getStaticPaths = () =>
  dataFiles().map(({ body, ...params }) => ({ params, props: { body } }));

export const GET = ({ props, params }) =>
  new Response(props.body, {
    headers: { 'Content-Type': params.file.endsWith('.csv') ? 'text/csv; charset=utf-8' : 'image/svg+xml' },
  });
