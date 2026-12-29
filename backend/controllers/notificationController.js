const Notification=require('../models/Notification');
exports.list=async(req,res,next)=>{try{const n=await Notification.find({recipient:req.user._id}).sort({createdAt:-1}).populate('sender','name username profilePicture').populate('post','image');res.json(n);}catch(e){next(e)}};
exports.read=async(req,res,next)=>{try{const n=await Notification.findOneAndUpdate({_id:req.params.id,recipient:req.user._id},{isRead:true},{new:true});if(!n)return res.status(404).json({message:'Notification not found'});res.json(n);}catch(e){next(e)}};
