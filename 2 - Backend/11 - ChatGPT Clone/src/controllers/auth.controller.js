const userModel = require('../models/user.model');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const getRegisterController = async(req, res) => {
  res.render('register');
};

const postRegisterController = async (req, res) => {
  const {username, email, password} = req.body;

  const isUserExists  = await userModel.findOne({
    $or: [
      {username: username},
      {email: email}
    ]
  })

  if(isUserExists){
    return res.status(400).json({
      message: "User already exists!"
    })
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  
  const user = await userModel.create({
    username: username,
    email: email,
    password: hashedPassword,
  })

  const token = jwt.sign({id: user._id}, process.env.JWT_SECRET);

  res.cookie('token', token);

  return res.redirect('/auth/login')
};

const getLoginController = async (req, res) => {
  res.render('login');
};

const postLoginController = async (req, res) => {
  const {email, password} = req.body;

  const user = await userModel.findOne({
    email
  });

  if(!user){
    return res.redirect('/login?error=User not found');
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);

  if(!isPasswordValid){
    return res.redirect('/login?error=Invalid Password');
  } 

  const token = jwt.sign({id: user._id}, process.env.JWT_SECRET);

  res.cookie('token', token);

  return res.redirect('/');
};

const userLogout = async (req, res) => {
  res.clearCookie('token');
  return res.redirect('/auth/login');
}

module.exports = {
  getRegisterController, 
  postRegisterController,
  getLoginController,
  postLoginController,
  userLogout
};