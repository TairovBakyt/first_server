const http = require('http');

const server = http.createServer((req,res)=>{

    // console.log(req.method);
    // console.log(req.url);

    if(req.method === 'GET' && req.url=== '/users'){
        const users = [
            {id:1,name: "Alex",age: 20},
            {id:2,name: "Alena",age: 30}
        ];

        res.setHeader('Content-type', 'application/json');
        res.end(JSON.stringify(users));
    }


    res.write('hello back');
    res.end();
});

server.listen(3000, ()=>{
    console.log("Server running")
});