const express = require('express');
const app = express();

const port = 8000;

//! middlewares
app.use(express.json())

// custom middleware

function onlyAdmin(req,res,next) {
    // const role = req.body.role;
    const {role} = req.body;

    if(role === "Admin") {
        next();
    }else{
        res.json({err: "This route is protected"})
    }

}


//! routes

app.get("/",(req,res)=> {
   res.json({status: true, msg: "Welcome to home page"})
})
app.get("/todo",(req,res)=> {
   res.json({status: true, data: []})
})
app.post("/todo",(req,res)=> {
    const data = req.body;
   res.json({status: true,msg: "new todo added", data:data})
})

app.patch("/todo",(req,res)=> {
   const data = req.body;
   res.json({status: true,msg: `todo with id ${data.id} was updated successully`, data:data})
})
app.delete("/todo",(req,res)=> {
   const data = req.body;
   res.json({status: true,msg: `todo with id ${data.id} was deleted successully`, data:data})
})

// blog route

app.get("/blog",(req,res)=> {
   res.json({status: true, data: []})
})
app.post("/blog",onlyAdmin,(req,res)=> {
    const data = req.body;
   res.json({status: true,msg: "new blog added", data:data})
})
app.delete("/blog",onlyAdmin,(req,res)=> {
    const data = req.body;
   res.json({status: true,msg: " blog deleted", data:data})
})


//! handle invalid routes

app.use((req,res,next)=> {
    res.status(404).json({
        status: false,
        method: req.method,
        url: req.originalUrl,
        err: "Route not found"
    })
})


//! start server

app.listen(port,()=> {
    console.log(`Serving listening to requests on http://localhost:${port}`)
})


