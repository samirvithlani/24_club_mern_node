const express = require("express")
const app = express() // ref . object

const userRoutes = require("./src/routes/UserRoutes")
app.use(userRoutes)//app provide..


const PORT = 3000
app.listen(PORT,()=>{
    console.log(`server started...`)
})

