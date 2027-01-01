const mongoose = require("mongoose")
const Schema = mongoose.Schema //class

const userSchema = new Schema({
    //fileds
})

module.exports =  mongoose.model("users",userSchema)

//db.users.find()