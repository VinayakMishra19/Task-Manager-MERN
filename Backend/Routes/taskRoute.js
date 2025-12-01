import express from "express";
import {
  createTask,
  FetchAllTasks,
  UpdateTaskById,
  DeleteTaskById,
} from "../Controllers/TaskController.js";

const router = express.Router();

//To get all the task
router.get("/", FetchAllTasks);

//To create tasks
router.post("/", createTask);

//To update tasks
router.put("/:id", UpdateTaskById);

//To delete tasks
router.delete("/:id", DeleteTaskById);

export default router;
