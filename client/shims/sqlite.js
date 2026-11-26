// node:sqlite's DatabaseSync over sql.js (SQLite compiled to WebAssembly), for the on-device build.
// localapi.js calls setup() first with the sql.js module, the saved file (or null) and a
// function that is called after every write, so the file can be saved.
let SQL = null;
let saved = null;
let onWrite = () => {};

export function setup(sqlJs, bytes, writeHook) {
  SQL = sqlJs;
  saved = bytes;
  onWrite = writeHook;
}

const READ_ONLY = /^\s*(SELECT|PRAGMA table_info|WITH)\b/i;

export class DatabaseSync {
  constructor() {
    if (!SQL) throw new Error('sqlite shim: call setup() first');
    this.raw = new SQL.Database(saved ?? undefined);
  }

  exec(sql) {
    this.raw.exec(sql);
    if (!READ_ONLY.test(sql)) onWrite();
  }

  prepare(sql) {
    const raw = this.raw;
    const each = (params, fn) => {
      const stmt = raw.prepare(sql);
      try {
        if (params.length) stmt.bind(params.map((p) => (p === undefined ? null : p)));
        while (stmt.step()) if (fn(stmt.getAsObject()) === false) break;
      } finally {
        stmt.free();
      }
    };
    return {
      get(...params) {
        let row;
        each(params, (r) => { row = r; return false; });
        return row;
      },
      all(...params) {
        const rows = [];
        each(params, (r) => { rows.push(r); });
        return rows;
      },
      run(...params) {
        each(params, () => {});
        const changes = raw.getRowsModified();
        const id = raw.exec('SELECT last_insert_rowid() AS id')[0]?.values[0][0] ?? 0;
        onWrite();
        return { changes, lastInsertRowid: id };
      },
    };
  }

  export() { return this.raw.export(); }
  close() { this.raw.close(); }
}
