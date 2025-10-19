import express from "express"
import { createUser, getUser, getUsers } from "../controllers/userController.js"

const router = express.Router()

router.post("/create",createUser)
router.get("/get/:id",getUser)
router.get("/get",getUsers)

export default router