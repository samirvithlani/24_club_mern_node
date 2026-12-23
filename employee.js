var y;
const SetEmployee= (x)=>{
    y=x
    console.log("set employee called...")
}

const GetEmployee = ()=>{
    console.log("get employee called..")
    return y;
}
//module.exports = SetEmployee
module.exports ={
    SetEmployee,GetEmployee
}