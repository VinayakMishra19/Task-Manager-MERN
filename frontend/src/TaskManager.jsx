import React, { useEffect, useState } from "react";
import {
  FaCheck,
  FaPencilAlt,
  FaPlus,
  FaSearch,
  FaTrash,
} from "react-icons/fa";
import { ToastContainer } from "react-toastify";
import { CreateTask, DeleteTask, GetAllTasks, UpdateTaskById } from "./Api";
import { notify } from "./Utils";

const TaskManager = () => {
  const [input, setInput] = useState("");

  const [task, setTask] = useState([]);

  const [copyTasks, setCopyTasks] = useState([]);

  const [updateTask, setUpdateTask] = useState(null);

  const handleTask = () => {
    if (updateTask && input) {
      //update api call
      const obj = {
        taskName: input,
        IsDone: updateTask.IsDone,
        _id: updateTask._id,
      };
      handleUpdateItem(obj);
    } else if (updateTask === null && input) {
      // create api call
      handleAddTask();
    }
    setInput("");
  };

  useEffect(() => {
    if (updateTask) {
      setInput(updateTask.taskName);
    }
  }, [updateTask]);

  const handleAddTask = async () => {
    const obj = {
      taskName: input,
      IsDone: false,
    };
    try {
      const { success, message } = await CreateTask(obj);
      if (success) {
        //Success Tostify
        notify(message, "success");
      } else {
        //Unsuccess Tostify
        notify(message, "error");
      }
      fetchAllTasks();
      setInput("");
    } catch (error) {
      console.error(error);
      notify("Failed to create task", "error");
    }
  };

  const fetchAllTasks = async () => {
    try {
      const { success, message, data } = await GetAllTasks();
      setTask(data);
      setCopyTasks(data);
    } catch (error) {
      console.error(error);
      notify("Failed to create task", "error");
    }
  };
  useEffect(() => {
    fetchAllTasks();
  }, []);

  const handleDelete = async (id) => {
    try {
      const { success, message } = await DeleteTask(id);
      if (success) {
        //Success Tostify
        notify(message, "success");
      } else {
        //Unsuccess Tostify
        notify(message, "error");
      }
      fetchAllTasks();
    } catch (error) {
      console.error(error);
      notify("Failed to delete", "error");
    }
  };

  const handleCheckandUncheck = async (item) => {
    const { _id, IsDone, taskName } = item;
    const obj = {
      taskName,
      IsDone: !IsDone,
    };
    try {
      const { success, message } = await UpdateTaskById(_id, obj);
      if (success) {
        //Success Tostify
        notify(message, "success");
      } else {
        //Unsuccess Tostify
        notify(message, "error");
      }
      fetchAllTasks();
    } catch (error) {
      console.error(error);
      notify("Failed to delete", "error");
    }
  };

  const handleUpdateItem = async (updateobj) => {
    const { _id, IsDone, taskName } = updateobj;
    const obj = {
      taskName,
      IsDone,
    };
    try {
      const { success, message } = await UpdateTaskById(_id, obj);
      if (success) {
        //Success Tostify
        notify(message, "success");
      } else {
        //Unsuccess Tostify
        notify(message, "error");
      }
      fetchAllTasks();
    } catch (error) {
      console.error(error);
      notify("Failed to delete", "error");
    }
  };

  const handleSearch = (e) => {
    const term = e.target.value.toLowerCase();
    const oldTasks = [...copyTasks];
    const results = oldTasks.filter((item) =>
      item.taskName.toLowerCase().includes(term)
    );
    setTask(results);
  };

  return (
    <div className="d-flex flex-column align-items-center w-50 m-auto mt-5">
      <h1 className="mb-4">Task Manager</h1>

      {/* {"Input and search box"} */}
      <div className="d-flex justify-content-between align-items-center mb-4 w-100">
        <div className="input-group flex-grow-1 me-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Add New Task"
            className="form-control me-1"
          />

          <button onClick={handleTask} className="btn btn-success btn-sm me-2">
            <FaPlus className="m-2" />
          </button>
        </div>

        <div className="input-group flex-grow-1">
          <span className="input-group-text">
            <FaSearch />
          </span>
          <input
            onChange={handleSearch}
            type="text"
            className="form-control"
            placeholder="Search Task..."
          />
        </div>
      </div>

      {/* {"List of items"} */}
      <div className="d-flex flex-column w-100">
        {task.map((item) => (
          <div
            key={item._id}
            className="m-2 p-2 border bg-light w-100 rounded-3 d-flex justify-content-between align-items-center"
          >
            <span className={item.IsDone ? "text-decoration-line-through" : ""}>
              {item.taskName}
            </span>
            <div className="">
              <button
                onClick={() => handleCheckandUncheck(item)}
                className="btn btn-success btn-sm me-2"
                type="button"
              >
                <FaCheck />
              </button>
              <button
                onClick={() => setUpdateTask(item)}
                className="btn btn-success btn-sm me-2"
                type="button"
              >
                <FaPencilAlt />
              </button>
              <button
                onClick={() => handleDelete(item._id)}
                className="btn btn-danger btn-sm me-2"
                type="button"
              >
                <FaTrash />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* {'Toastify'} */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
      />
    </div>
  );
};

export default TaskManager;
