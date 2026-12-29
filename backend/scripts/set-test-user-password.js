require('dotenv').config();
const mongoose=require('mongoose');
const bcrypt=require('bcryptjs');
const User=require('../models/User');

(async()=>{
  await mongoose.connect(process.env.MONGO_URI);
  const password='12345678';
  const hash=await bcrypt.hash(password,12);
  let user=await User.findOne({$or:[{username:'testuser'},{email:'testuser@example.com'}]});
  if(user){
    user.password=hash;
    await user.save();
    console.log('UPDATED',user.username,user.email);
  }else{
    user=await User.create({name:'PIXORA Test User',username:'testuser',email:'testuser@example.com',password:hash});
    console.log('CREATED',user.username,user.email);
  }
  await mongoose.disconnect();
})().catch(error=>{
  console.error(error.message);
  process.exit(1);
});
