// http module is a built-in module in Node.js that allows you to create an HTTP server and handle HTTP requests and responses. it enables creation of rest api's, web pages and other networked applications.
// a web server serves web content (html, css js, etc) to clients (usually web browsers) over the HTTP/HTTPS protocols. it listens for incoming requests on a specified port and responds with the requested resources or data. web servers can also handle routing, authentication, and other server-side logic.


const http = require('http');
const port = 3000;
const server = http.createServer((req, res) => {
    if(req.url === '/'){
        res.write("Hello, welcome to the HTTP module and server in Node.js!");
        res.end();
    }

    if(req.url === '/blog'){
        res.write("you are at the blog page");
        res.end();
    }

    if(req.url === '/blog/comments'){
        res.write("you are at the blog's comment page");
        res.end();
    }

    if(req.url === '/contact'){
        res.setHeader('Content-Type', 'text/plain');
        res.write("you are at the contact page");
        res.end();
    }

    if(req.url === '/html-rendering'){
        res.setHeader('Content-Type', 'text/HTML');
        res.write("<h1>you are at the html rendered page now.</h1>");
        res.end();
    }
});
server.listen(port, () => {
    console.log(`Server running at http://localhost:${port}/`);
});