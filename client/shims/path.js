// node:path for the on-device build: string helpers, enough for assemble.js.
export const join = (...parts) => parts.filter(Boolean).join('/').replace(/\/+/g, '/');
export const dirname = (p) => String(p).replace(/\/[^/]*$/, '') || '/';
export default { join, dirname };
