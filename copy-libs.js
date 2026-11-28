// Bundles the map library into the app so it loads without a CDN.
const fs = require('fs'), path = require('path');
const src = path.join(__dirname, '..', 'node_modules', 'leaflet', 'dist');
const dst = path.join(__dirname, '..', 'www', 'lib', 'leaflet');
fs.mkdirSync(dst, { recursive: true });
for (const f of ['leaflet.js', 'leaflet.css']) fs.copyFileSync(path.join(src, f), path.join(dst, f));
console.log('Leaflet copied to www/lib/leaflet');
