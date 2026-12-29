const r=require('express').Router(),c=require('../controllers/commentController'),auth=require('../middleware/auth');
r.post('/:id/comments',auth,c.add);r.get('/:id/comments',auth,c.list);module.exports=r;
