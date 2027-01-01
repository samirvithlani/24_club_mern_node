const userSchema = require("../models/UserModel");

//userSchema == db.users

const getAllUsers = async (req, res) => {
  const users = await userSchema.find(); //[]

  res.json({
    data: users,
    message: "get all users called...",
  });
};

// db.users.findOne
//userSchema.findOne
const getUserById = async (req, res) => {
  const id = req.params.id;

  //userSchema.findOne({_id:mongoose.ObjectId("")})
  const foundUser = await userSchema.findById(id);
  //console.log(id)
  //res.json({id:id})
  if (foundUser) {
    res.json({
      message: "user found",
      data: foundUser,
    });
  }
  else{
    res.json({
      message: "user not found",
      
    });
  }
};

module.exports = {
  getAllUsers,
  getUserById,
};
