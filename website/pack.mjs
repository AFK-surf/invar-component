#!/usr/bin/env node
// Packs the app's .wasm in a built site as small as Brotli goes, beside it (`<name>.wasm.br`), for `worker.mjs` to send.
//   node website/pack.mjs <dist dir>
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const assets = path.join(path.resolve(process.argv[2] || 'target/website'), 'assets');
for (const name of fs.readdirSync(assets).filter((f) => f.endsWith('.wasm'))) {
  const plain = fs.readFileSync(path.join(assets, name));
  const packed = zlib.brotliCompressSync(plain, { params: {
    [zlib.constants.BROTLI_PARAM_QUALITY]: 11,
    [zlib.constants.BROTLI_PARAM_LGWIN]: 24,
    [zlib.constants.BROTLI_PARAM_SIZE_HINT]: plain.length,
  } });
  fs.writeFileSync(path.join(assets, `${name}.br`), packed);
  console.log(`${name}: ${plain.length} bytes, ${packed.length} packed`);
}
