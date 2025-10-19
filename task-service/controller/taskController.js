import Task from "../model/Task.js";
import { getChannel } from "../producer/notiProducer.js";

export const createTask = async (req, res) => {
  try {
    const { title, description, userId } = req.body;
    const newTask = new Task({ title, description, userId });
    const savedTask = await newTask.save();

    const message = { taskId: savedTask._id, title, userId };

    const channel = getChannel();

    if (!channel) {
      return res
        .status(500)
        .json({ error: "RabbitMQ channel not established" });
    }

    channel.sendToQueue("task_created", Buffer.from(JSON.stringify(message)));

    res.status(201).json(savedTask);
  } catch (error) {
    console.error("Error creating task:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find();
    res.status(200).json(tasks);
  } catch (error) {
    console.error("Error fetching tasks:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};
