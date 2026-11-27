require("dotenv").config();
const app=require("./app");
const connectDB=require("./config/db");
const PORT=process.env.PORT||5000;
(async()=>{try{await connectDB();app.listen(PORT,()=>console.log(`Osumare API running at http://localhost:${PORT}`));}
catch(e){console.error("Startup failed:",e.message);process.exit(1);}})();
