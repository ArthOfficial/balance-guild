import { serverAddress } from './content.mjs';

const endpoint = `https://api.mcstatus.io/v2/status/java/${serverAddress}?query=false&timeout=3`;
const unavailable = { state: 'unavailable', players: null };
let cached;
let pending;

async function check() {
  try {
    const response = await fetch(endpoint, { signal: AbortSignal.timeout(5500) });
    if (!response.ok) return unavailable;
    const data = await response.json();
    if (data.online === false) return { state: 'no-response', players: null };
    if (data.online !== true) return unavailable;
    const players = data.players?.online;
    return { state: 'online', players: Number.isInteger(players) && players >= 0 ? players : null };
  } catch {
    return unavailable;
  }
}

export async function minecraftStatus() {
  if (cached && Date.now() < cached.until) return cached.result;
  pending ??= check().then(result => {
    cached = { result, until: Date.now() + (result.state === 'unavailable' ? 15000 : 60000) };
    pending = undefined;
    return result;
  });
  return pending;
}
