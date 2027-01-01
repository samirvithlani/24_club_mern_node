const router = require("express").Router()
const userController = require("../controllers/UserController")
//router.get("/users",(req,res)=>{})
//localhost:3000/users
router.get("/users",userController.getAllUsers)
router.get("/user/:id",userController.getUserById)
module.exports = router    