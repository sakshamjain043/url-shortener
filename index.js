const express = require("express");
const path = require("path")
const urlRouter = require("./routes/user")
const staticRoute = require("./routes/staticRouter")
const app = express();
const PORT = 8002;
const URL = require("./models/user")
const { connectToMongoDb } = require("./connection")
const User = require("./models/user");

connectToMongoDb("mongodb://127.0.0.1:27017/URL-SHORTNER")
    .then(() => console.log("MongoDb Connected!"))

app.set("view engine","ejs")   
app.set("views",path.resolve("./views"))
app.get("/test",async(req,res)=>{
    const allUrls = await URL.find({})
    return res.render("home",{
        urls : allUrls
    })
})
app.get("/clear", async (req, res) => {
    await URL.deleteMany({});
    res.send("All URLs deleted");
});

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use("/url", urlRouter)
app.use("/",staticRoute);
app.get("/url/:shortId", async (req, res) => {
    const shortId = req.params.shortId;
    const entry = await URL.findOneAndUpdate({
        shortId,
    },
        {
            $push: {
                visitHistory: {
                    timestamp: Date.now()
                },
            }
        }); res.redirect(entry.redirectURL)
})
app.listen(PORT, () => console.log("Server Started!"))