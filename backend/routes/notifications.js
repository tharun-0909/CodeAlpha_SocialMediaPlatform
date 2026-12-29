const r=require('express').Router(),c=require('../controllers/notificationController'),auth=require('../middleware/auth');
r.get('/',auth,c.list);r.patch('/:id/read',auth,c.read);module.exports=r;
