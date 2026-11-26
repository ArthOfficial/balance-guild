export const assetTypes = {
  'site.css': 'text/css; charset=utf-8',
  'site.js': 'text/javascript; charset=utf-8',
  'crest.svg': 'image/svg+xml',
  'fortress.jpg': 'image/jpeg'
};

export function assetResponse(bytes, type, head) {
  if (!bytes) return new Response(head ? null : 'File not found', { status: 404 });
  return new Response(head ? null : bytes, { headers: {
    'Content-Type': type,
    'Content-Length': bytes.byteLength,
    'X-Content-Type-Options': 'nosniff',
    'Cache-Control': 'public, max-age=3600'
  } });
}
