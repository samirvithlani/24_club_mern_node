const express = require("express")
const app = express() // ref . object


//GET --> Rest web service
//localhost:3000/test
app.get("/test",(req,res)=>{
    console.log("test api called..")
    res.send("test api called...")
})
const users = [
    {
    id:1,name:"raj",age:23,status:false
},
{
    id:1,name:"raj",age:23,status:false
},{
    id:1,name:"raj",age:23,status:false
},
{
    id:1,name:"raj",age:23,status:false
}

]
const user = {
    id:1,name:"raj",age:23,status:false
}
//localhost:3000/user
app.get("/user",(req,res)=>{
    //res.json(user)
    res.json({
        message:"user fetched",
        data:user
    })
})

app.get("/users",(req,res)=>{
    res.json({
        message:"users fetched..",
        data:users
    })
})

//localhost:3000/student
app.get("/student",(req,res)=>{
    console.log(req.query)
    //res.json("ok")
    console.log(req.query.name)
    res.json({data:req.query})
})





const PORT = 3000
app.listen(PORT,()=>{
    console.log(`server started...`)
})

