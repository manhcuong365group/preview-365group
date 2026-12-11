import http from 'http';import fs from 'fs';import path from 'path';
const root=path.resolve('auto365');const types={'.html':'text/html;charset=utf-8','.webp':'image/webp','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.css':'text/css','.js':'text/javascript','.mp4':'video/mp4'};
http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);let f=path.join(root,u);if(u.endsWith('/'))f=path.join(f,'index.html');
fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end('nf')}r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(d)})}).listen(9317);
