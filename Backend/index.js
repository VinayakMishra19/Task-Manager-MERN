import express from "express";
import dotenv from "dotenv";
import ConnectDB from "./Models/db.js";
import taskroute from "./Routes/taskRoute.js";
import bodyParser from "body-parser";
import cors from "cors";

const app = express();

app.use(cors());

dotenv.config();

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log(`Server running at port ${PORT}`);
});

app.use(bodyParser.json());
app.use("/tasks", taskroute);

ConnectDB();
