// node:fs for the on-device build: the app passes the texts in, so nothing is read from disk.
export const existsSync = () => false;
export function readFileSync(p) { throw new Error(`no file system on the phone: ${p}`); }
