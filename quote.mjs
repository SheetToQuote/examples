// Run with Node.js 20+ and SHEETTOQUOTE_KEY set in your environment.
import { existsSync } from 'node:fs';
import { readFile, writeFile } from 'node:fs/promises';

const key = process.env.SHEETTOQUOTE_KEY;
const target = 'node-quote.pdf';
if (!key) throw new Error('Set SHEETTOQUOTE_KEY in your environment.');
if (existsSync(target)) throw new Error('Move node-quote.pdf before running this example again.');

const result = await fetch('https://sheettoquote.com/v1/quotes', {
  method: 'POST',
  redirect: 'error',
  signal: AbortSignal.timeout(30000),
  headers: {
    Authorization: 'Bearer ' + key,
    'Content-Type': 'application/json',
    Accept: 'application/pdf',
  },
  body: await readFile(new URL('./quote.json', import.meta.url)),
});
if (result.status !== 200 || result.headers.get('content-type')?.split(';')[0] !== 'application/pdf') {
  throw new Error('Unexpected HTTP ' + result.status + ' response. See https://sheettoquote.com/docs');
}
const pdf = Buffer.from(await result.arrayBuffer());
if (pdf.toString('ascii', 0, 5) !== '%PDF-') throw new Error('Response did not contain a PDF.');
await writeFile(target, pdf, { flag: 'wx' });
console.log('Saved ' + target);
