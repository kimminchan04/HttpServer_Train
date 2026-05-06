const http = require("http");
const fs = require("fs").promises;
const path = require("path");
const users = {};
const posts = {};
const session = {};
const parseCookies = (cookie = "") => 
    cookie.split(';')
        .map(v => v.split('='))
        .reduce((acc, [k, v]) => {
            acc[k.trim()] = decodeURIComponent(v);

            return acc;
        }, {});
http.createServer(async (req, res) => {
    const cookies = parseCookies(req.headers.cookie);
    try {
        if (req.method == "GET") {
            if (req.url == "/login") {
                const data = await fs.readFile(path.join(__dirname, "login.html"));
                res.writeHead(200, {"Content-Type" : "text/html; charset=utf-8"});

                return res.end(data);
            }
            if (req.url.startsWith("/login?")) {
                const url = new URL(req.url, "http://localhost:8082");
                const name = url.searchParams.get("name");
                const expires = new Date();
                expires.setMinutes(expires.getMinutes() + 5);
                const uniqueInt = Date.now();
                session[uniqueInt] = {name, expires};
                res.writeHead(200, {
                    "Content-Type" : "application/json; charset=utf-8", "Set-Cookie": `session=${uniqueInt}; Expires=${expires.toGMTString()}; HttpOnly; Path=/`
                });

                return res.end(JSON.stringify({name}));
            }
            if (req.url == "/session") {
                if (cookies.session && session[cookies.session] && session[cookies.session].expires > new Date()) {
                    res.writeHead(200, {"Content-Type" : "application/json; charset=utf-8"});

                    return res.end(JSON.stringify({name: session[cookies.session].name}));
                }
                res.writeHead(200, {"Content-Type" : "application/json; charset=utf-8"});

                return res.end(JSON.stringify({name: null}));
            }
            if (req.url == '/') {
                const data = await fs.readFile(path.join(__dirname, "restFront.html"));
                res.writeHead(200, {"Content-Type" : "text/html; charset=utf-8"});
                
                return res.end(data);
            } else if (req.url == "/about") {
                const data = await fs.readFile(path.join(__dirname, "about.html"));
                res.writeHead(200, {"Content-Type" : "text/html; charset=utf-8"});

                return res.end(data);
            } else if (req.url == "/users") {
                res.writeHead(200, {"Content-Type" : "application/json; charset=utf-8"});

                return res.end(JSON.stringify(users));
            } else if (req.url == "/posts") {
                res.writeHead(200, {"Content-Type" : "application/json; charset=utf-8"});

                return res.end(JSON.stringify(posts));
            }
            try {
                const data = await fs.readFile(path.join(__dirname, req.url));

                return res.end(data);
            } catch (err){}
        } else if (req.method == "POST") {
            if (req.url == "/user") {
                let body = "";
                req.on("data", (data) => {
                    body += data;
                });

                return req.on("end", () => {
                    console.log("POST User Body: ", body);
                    const {name} = JSON.parse(body);
                    const id = Date.now();
                    users[id] = name;
                    res.writeHead(201, {"Content-Type" : "text/plain; charset=utf-8"});
                    res.end("Sign Up Successed");
                });
            } else if (req.url == "/post") {
                let body = "";
                req.on("data", (data) => {
                    body += data;
                });

                return req.on("end", () => {
                    console.log("POST Post Body: ", body);
                    const {title, content} = JSON.parse(body);
                    const id = Date.now();
                    posts[id] = {title, content};
                    res.writeHead(201, {"Content-Type" : "text/plain; charset=utf-8"});
                    res.end("Posting Successed");
                });
            }
        } else if (req.method == "PUT") {
            if (req.url.startsWith("/user/")) {
                const key = req.url.split('/')[2];
                let body = "";
                req.on("data", (data) => {
                    body += data;
                });
                
                return req.on("end", () => {
                    console.log("PUT Body: ", body);
                    users[key] = JSON.parse(body).name;
                    res.writeHead(200, {"Content-Type" : "text/plain; charset=utf-8"});

                    return res.end(JSON.stringify(users));
                });
            }
        } else if (req.method == "DELETE") {
            if (req.url.startsWith("/user/")) {
                const key = req.url.split('/')[2];
                delete users[key];
                res.writeHead(200, {"Content-Type" : "text/plain; charset=utf-8"});

                return res.end(JSON.stringify(users));
            } else if (req.url.startsWith("/post/")) {
                const key = req.url.split('/')[2];
                delete posts[key];
                res.writeHead(200, {"Content-Type" : "text/plain; charset=utf-8"});

                return res.end(JSON.stringify(posts));
            }
        }
        res.writeHead(404);
        
        return res.end("Not Found");
    } catch (err) {
        console.error(err);
        res.writeHead(500, {"Content-Type" : "text/plain; charset=utf-8"});
        res.end(err.message);
    }
})
.listen(8082, () => {
    console.log("8082 Port Server Waiting");
});