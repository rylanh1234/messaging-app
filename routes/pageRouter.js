const { Router } = require("express");
const pageRouter = Router();
const path = require("node:path");

pageRouter.get("/sign-up", (req, res) => {
    res.sendFile(path.join(__dirname, "../public/sign-up.html"));
})

pageRouter.get("/login", (req, res) => {
    res.sendFile(path.join(__dirname, "../public/login.html"));
})

pageRouter.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "../public/index.html"));
})
pageRouter.get("/new", (req, res) => {
    res.sendFile(path.join(__dirname, "../public/new.html"));
})
pageRouter.get("/@:username", (req, res) => {
    res.sendFile(path.join(__dirname, "../public/conversation.html"));
})

module.exports = pageRouter;