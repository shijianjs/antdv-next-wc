// Dumps the runtime props/emits of every antdv-next export. antdv-next's
// components carry build-time generated prop tables (vite-plugin-tsx-resolve-types),
// which is what the custom element factory relies on; this script is how the
// coverage table is verified instead of guessing from the type definitions.
import * as antdv from 'antdv-next';

function typeName(t) {
  if (t == null) return 'any';
  if (Array.isArray(t)) return t.map(typeName).join('|');
  const names = Object.keys(antdv.type ?? {});
  if (t === String) return 'string';
  if (t === Number) return 'number';
  if (t === Boolean) return 'boolean';
  if (t === Object) return 'object';
  if (t === Array) return 'array';
  if (t === Function) return 'function';
  return t.name || 'unknown';
}

const out = {};
for (const [key, value] of Object.entries(antdv)) {
  if (typeof value !== 'object' || value === null) continue;
  if (!value.name && !value.props && !value.emits) continue;
  const props = value.props;
  const propTable = {};
  if (Array.isArray(props)) {
    for (const p of props) propTable[p] = 'any';
  } else if (props) {
    for (const [name, opt] of Object.entries(props)) {
      if (opt == null) propTable[name] = 'any';
      else if (typeof opt === 'function') propTable[name] = typeName(opt);
      else {
        const types = typeName(opt.type);
        propTable[name] = opt.default !== undefined ? `${types}=${JSON.stringify(opt.default)}` : types;
      }
    }
  }
  const emits = Array.isArray(value.emits) ? value.emits : value.emits ? Object.keys(value.emits) : [];
  out[key] = {name: value.name, props: propTable, emits};
}

console.log(JSON.stringify(out, null, 2));
