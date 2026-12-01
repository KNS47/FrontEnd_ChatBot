import { copyFileSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';

const local = process.argv.includes('--local');
const url = new URL(process.env.BACKEND_ORIGIN || 'invalid:');
if ((url.protocol !== 'https:' && !(local && url.protocol === 'http:')) || url.username || url.password ||
    url.pathname !== '/' || url.search || url.hash) {
    throw new Error('Set BACKEND_ORIGIN to an origin (HTTPS required on Vercel).');
}

const output = local ? '.vercel/local' : '.vercel/output';
mkdirSync(output + '/static', { recursive: true });
for (const file of readdirSync('.', { withFileTypes: true })) {
    if (file.isFile() && /^[\w-]+\.(html|css|js)$/.test(file.name)) {
        copyFileSync(file.name, output + '/static/' + file.name);
    }
}
if (local) {
    writeFileSync(output + '/static/config.js', 'window.API_BASE = ' + JSON.stringify(url.origin) + ';\n');
}
const routes = [
    { src: '/(.*)', headers: { 'X-Frame-Options': 'DENY', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'strict-origin-when-cross-origin' }, continue: true },
    { src: '^/$', dest: '/index.html' },
    { src: '^/admin/?$', dest: '/admin.html' },
    { src: '^/api/login/?$', dest: '/login.html' },
    { src: '^/admin/stats/?$', dest: '/stats.html' },
    { src: '^/backend/(.*)$', dest: url.origin + '/$1' },
    { handle: 'filesystem' }
];
writeFileSync(output + '/config.json', JSON.stringify({ version: 3, routes }));
