const http=require('http')
const server=http.createServer((req,res)=>{
    if(req.url==='/'){
        res.end('welcome to home')
    }
    if(req.url==='/about'){
        res.end('here is history')
    }
    res.end('<h1>oops<h1/>')
}
)
server.listen(5000)