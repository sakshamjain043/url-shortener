const URL =  require("../models/user")
const shortid= require("shortid")

async function handleCreateUrlShortner(req,res){
    const body = req.body;
    if(!body.url) return res.status(400).json({error: "url is required"})
    const shortID = shortid()
    await URL.create({
        shortId: shortID,
        redirectURL: body.url,
        visitHistory: [],
    })
    const allUrls = await URL.find({})
    return res.render("home",{
        id: shortID,
        urls: allUrls
    })
}

async function handleGetAnalytics(req,res){
    const shortId = req.params.shortId;
    const result = await URL.findOne({ shortId });
    return res.json({
        totalClicks: result.visitHistory.length,
        analytics: result.visitHistory,
    })
}

module.exports ={
    handleCreateUrlShortner,
    handleGetAnalytics
}