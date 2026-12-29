const r=require('express').Router(),c=require('../controllers/commentController'),auth=require('../middleware/auth');
r.delete('/:id',auth,c.remove);module.exports=r;
