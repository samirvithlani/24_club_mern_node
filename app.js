console.log("app.js")
var user = require("./users") //userName
var employee = require("./employee")
const {setStudents,getStudents} = require("./student") // object destruture..
console.log(user)
console.log(user.userName)
console.log(user.userAge)

console.log(employee)
//employee()
employee.SetEmployee(100)
var a = employee.GetEmployee()
console.log("a",a)
setStudents()
getStudents()