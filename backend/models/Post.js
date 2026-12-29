const mongoose=require('mongoose');
const post=new mongoose.Schema({user:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true,index:true},image:{type:String,required:true},caption:{type:String,maxlength:2200,default:''},hashtags:[{type:String,lowercase:true}],likes:[{type:mongoose.Schema.Types.ObjectId,ref:'User'}]},{timestamps:true});
post.index({createdAt:-1});post.index({hashtags:1});
module.exports=mongoose.model('Post',post);
