const express = require("express");

const router = express.Router();

const {
    createTask,
    getAllTasks,
    getTaskById,
    updateTask,
    deleteTask,
    getTaskStats
} = require("../controllers/taskController");

// POST - Create a task
router.post("/", createTask);

// GET - Task statistics (keep before /:id)
router.get("/stats", getTaskStats);

// GET - Get all tasks
router.get("/", getAllTasks);

// GET - Get task by ID
router.get("/:id", getTaskById);

// PATCH - Update task
router.patch("/:id", updateTask);

// DELETE - Delete task
router.delete("/:id", deleteTask);

module.exports = router;