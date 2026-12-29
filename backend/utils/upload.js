const multer=require('multer');const cloudinary=require('../config/cloudinary');const {CloudinaryStorage}=require('multer-storage-cloudinary');
const storage=new CloudinaryStorage({cloudinary,params:{folder:'pixora',allowed_formats:['jpg','jpeg','png','webp'],transformation:[{width:1600,height:1600,crop:'limit',quality:'auto'}]}});
module.exports=multer({storage,limits:{fileSize:5*1024*1024},fileFilter:(q,f,cb)=>/^image\/(jpeg|png|webp)$/.test(f.mimetype)?cb(null,true):cb(new Error('Only JPG, PNG or WEBP images allowed'))});
