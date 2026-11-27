module.exports=(err,_req,res,_next)=>{
 console.error(err);
 res.status(err.status||500).json({message:process.env.NODE_ENV==="production"?"Internal server error":err.message});
};
