const { Router } = require("express");
const APIController = require("../controllers/APIController");
const APIRouter = Router();

APIRouter.get("/temp", APIController.tempUserGet);
APIRouter.get("/users", APIController.usersGet);
APIRouter.get("/user/:userId", APIController.getAllConversations);
APIRouter.get("/:username", APIController.conversationGet);
APIRouter.post("/new", APIController.newConversation);
APIRouter.post("/:conversationId/message", APIController.sendMessage);

module.exports = APIRouter;