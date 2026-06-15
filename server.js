import http from "http";
const hostname = '127.0.0.1';
const port = '3000';

import server from './route.js';

server.listen(port, hostname, ()=>{ console.log(`server running at http://${hostname}:${port}/`);});