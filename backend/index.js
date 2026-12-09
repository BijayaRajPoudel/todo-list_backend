import express from "express";

import todoRoute from "./routes/todo.route.js";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/todos", todoRoute);

app.get("/", (req, res) => {
  res.send("Welcome to the Todo API");
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
