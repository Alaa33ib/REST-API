import http from 'http';
import {getUsers, createUser} from "./controller.js";



export default http.createServer((req, res)=>{
    const reqUrl = new URL(req.url, `http://${req.headers.host}`);

    if (reqUrl.pathname === '/users' && req.method==='GET'){
        console.log(`Request type: ${req.method}, endpoint: ${req.url}`);
        getUsers(req, res);
    }
    else if (reqUrl.pathname === '/user' && req.method==='POST'){
        console.log(`request type: ${req.method}, Endpoint: ${req.url}`);
        createUser(req, res);
    }
    else {
        res.statusCode = 404;
        res.setHeader('content-type', 'application/json');
        res.end(JSON.stringify({error:"404 Not Found"}))
    }
})