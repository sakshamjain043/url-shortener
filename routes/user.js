const express = require("express")
const{handleCreateUrlShortner,handleGetAnalytics}=require("../controllers/index")

const router = express.Router();
router.post("/",handleCreateUrlShortner)
router.get("/analytics",handleGetAnalytics)
 
module.exports= router;
