const { Router } = require("express");
const APIController = require("../controllers/APIController");
const APIRouter = Router();

APIRouter.get("/users", APIController.usersGet);

module.exports = APIRouter;