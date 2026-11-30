// Stands in for next/dist/build/polyfills/polyfill-module (see turbopack.resolveAlias in
// next.config.js). Next imports that file unconditionally, whatever browserslist says; it only
// polyfills Array.prototype.at/flat/flatMap, Object.fromEntries/hasOwn, String trimStart/trimEnd,
// Symbol.description, Promise.finally and URL.canParse, all of which Next's own minimum browsers
// (Chrome/Edge/Firefox 111+, Safari 16.4+) already have. Re-check after upgrading Next.
export {};
