const router=require("express").Router();
router.get("/",(_req,res)=>res.json({status:"ok",service:"Osumare API"}));
module.exports=router;
