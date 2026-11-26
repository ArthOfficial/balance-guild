export const assetTypes = {
  'site.css': 'text/css; charset=utf-8',
  'site.js': 'text/javascript; charset=utf-8',
  'guild-icon.png': 'image/png',
  'guild-logo.png': 'image/png',
  'night-shore.png': 'image/png',
  'mode-duels.png': 'image/png',
  'mode-manhunt.png': 'image/png',
  'mode-ffa.png': 'image/png',
  'mode-crystal.png': 'image/png',
  'minecraftia.woff': 'font/woff',
  'pixelify-sans.ttf': 'font/ttf',
  'pixelify-OFL.txt': 'text/plain; charset=utf-8'
};

export function assetResponse(bytes, type, head) {
  if (!bytes) return new Response(head ? null : 'File not found', { status: 404 });
  return new Response(head ? null : bytes, { headers: {
    'Content-Type': type,
    'Content-Length': bytes.byteLength,
    'X-Content-Type-Options': 'nosniff',
    'Cache-Control': 'public, max-age=0, must-revalidate'
  } });
}
