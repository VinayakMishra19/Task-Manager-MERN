import TaskModel from "../Models/TaskManager.js";

// post data 
export const createTask = async (req, res) => {
  const data = req.body;
  try {
    const model = new TaskModel(data);
    await model.save();
    res
      .status(201)
      .json({ message: "Task Created Successfully", success: true });
  } catch (error) {
    res.status(500).json({ message: "Cannot create Task ", success: false });
  }
};

// Fetch all data 
export const FetchAllTasks = async (req, res) => {
  try {
    const data = await TaskModel.find({});
    res
      .status(200)
      .json({ message: "All Tasks Fetched Successfully", success: true, data});
  } catch (error) {
    res.status(500).json({ message: "Cannot Fetch Tasks ", success: false });
  }
};

//Update task
export const UpdateTaskById = async (req, res) => {
  try {
    const id = req.params.id;
    const body = req.body;
    const obj = {$set:{...body}}
    await TaskModel.findByIdAndUpdate(id,obj)
    res
      .status(200)
      .json({ message: " Task updated Successfully", success: true});
  } catch (error) {
    res.status(500).json({ message: "Cannot Update Tasks ", success: false });
  }
};

//deletetask
export const DeleteTaskById = async (req, res) => {
  try {
    const id = req.params.id;
    await TaskModel.findByIdAndDelete(id)
    res
      .status(200)
      .json({ message: "Tasks Deleted Successfully", success: true});
  } catch (error) {
    res.status(500).json({ message: "Cannot Delete Tasks ", success: false });
  }
};