import express from 'express';
import { createTask, getTasks } from '../controller/taskController.js';

const router = express.Router();

router.post("/create", createTask);
router.get("/get", getTasks);

export default router;