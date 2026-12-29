const r=require('express').Router(),c=require('../controllers/authController'),auth=require('../middleware/auth');
r.post('/register',c.register);r.post('/login',c.login);r.post('/logout',auth,c.logout);r.get('/me',auth,c.me);r.post('/forgot',c.forgot);r.post('/reset/:token',c.reset);module.exports=r;
