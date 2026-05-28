const { Router } = require("express");
const pageRouter = Router();
const path = require("node:path");

pageRouter.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "../public/index.html"));
})
pageRouter.get("/new", (req, res) => {
    res.sendFile(path.join(__dirname, "../public/new.html"));
})

module.exports = pageRouter;