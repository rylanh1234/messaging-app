const { Router } = require("express");
const APIController = require("../controllers/APIController");
const APIRouter = Router();

APIRouter.get("/temp", APIController.tempUserGet);
APIRouter.get("/defaultImages", APIController.defaultImagesGet);
APIRouter.get("/users", APIController.usersGet);
APIRouter.get("/user/:userId", APIController.getAllConversations);
APIRouter.get("/:username", APIController.conversationGet);
APIRouter.post("/new", APIController.newConversation);
APIRouter.post("/signup", APIController.signup)
APIRouter.post("/:conversationId/message", APIController.sendMessage);
APIRouter.patch("/:userId/edit/image", APIController.imagePatch);
APIRouter.patch("/:userId/edit/about", APIController.aboutPatch);

module.exports = APIRouter;