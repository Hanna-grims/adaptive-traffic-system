/**
 * Mock traffic-light data shared by the Dashboard and Monitor screens.
 *
 * In production these values come from Supabase / the Raspberry Pi feed.
 * Until that stream is wired up, the app renders this placeholder state so
 * the UI matches the target design.
 */

export const trafficLights = [
  {
    id: 'A',
    name: 'Traffic Light A',
    intersection: 'Intersection 1 – Brgy. Tabi One Lane Road',
    lastSeen: 'Never',
    online: false,
    cameraOnline: false,
    signal: 'GO',
    vehiclesToday: 0,
  },
  {
    id: 'B',
    name: 'Traffic Light B',
    intersection: 'Intersection 1 – Brgy. Tabi One Lane Road',
    lastSeen: 'Never',
    online: false,
    cameraOnline: false,
    signal: 'STOP',
    vehiclesToday: 0,
  },
];

export function getTrafficLight(id) {
  return trafficLights.find((light) => light.id === id) ?? null;
}
