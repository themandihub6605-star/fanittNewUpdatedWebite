// File: src/lib/device.ts  (fanitt-website)
// Which kind of device is looking at the site — used to pick the right download link.
const ua = typeof navigator !== 'undefined' ? navigator.userAgent : '';

export const IS_ANDROID = /Android/i.test(ua);
export const IS_IOS = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && typeof navigator !== 'undefined' && navigator.maxTouchPoints > 1);
/** Laptop / desktop: show a QR code so people can get the app on their phone. */
export const IS_DESKTOP = !IS_ANDROID && !IS_IOS && typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches;
