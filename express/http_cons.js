const http = require("http")

const server = http.createServer((req,res)=>{
    if(req.method === "GET" && req.url === "/"){
        res.end("GET Request")
    }else if(req.method === "POST" && req.url === "/"){
        res.end("POST Request")
    }else if(req.method === "PUT" && req.url === "/"){
        res.end("PUT Request")
    }
})
server.listen(3000,(req,res)=>{
    console.log("server is running on port: 3000")
})