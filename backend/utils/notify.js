const Notification=require('../models/Notification');
module.exports=(recipient,sender,type,post,comment)=>{if(String(recipient)===String(sender))return Promise.resolve();return Notification.create({recipient,sender,type,post,comment});};
