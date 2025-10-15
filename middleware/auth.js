const jwt = require('jsonwebtoken');

module.exports = function(req,res,next){
    const token = req.headers['authorization']?.split(' ')[1];
    if(!token) return res.status(401).json({success:false,message:'No token provided'});

    try{
        const decoded = jwt.verify(token,'your_jwt_secret_here');
        req.user = decoded.user;
        next();
    }catch(err){
        return res.status(401).json({success:false,message:'Invalid token'});
    }
};
