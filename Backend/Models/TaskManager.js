import mongoose from "mongoose";

const Schema = mongoose.Schema;

const TaskSchema = new Schema({
  taskName: {
    type: String,
    required: true,
  },
  IsDone: {
    type: Boolean,
    required: true,
  },
});

const TaskModel = mongoose.model("todos", TaskSchema); //schema is like rule for data input in that model

export default TaskModel;
