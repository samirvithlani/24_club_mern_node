const mongoose = require("mongoose")
const DbConnection = ()=>{
    mongoose.connect("mongodb://127.0.0.1:27017/24clubnode").then((data)=>{
        console.log("Db Conncted..")
    }).catch((err)=>{
        console.log("db connection faild",err)
    })
}
module.exports = DbConnection