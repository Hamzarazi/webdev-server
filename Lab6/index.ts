import mongoose from "mongoose";
import TodosDao from "./Todos/dao";
export default function Lab6(app) {
  const dao = TodosDao();
  const seed = [
    { title: "Learn Mongoose", completed: false },
    { title: "Import the Kambaz collections", completed: true },
    { title: "Connect to Atlas", completed: false },
  ];
  // Seed the todos collection once so the Lab 6 page has something to show
  const seedTodos = async () => {
    if ((await dao.countTodos()) === 0) {
      for (const todo of seed) await dao.createTodo(todo);
    }
  };
  if (mongoose.connection.readyState === 1) {
    seedTodos().catch((error) => console.error("Todo seed failed:", error.message));
  }

  const status = (req, res) => {
    const configured = Boolean(process.env.DATABASE_CONNECTION_STRING);
    const mongo = mongoose.connection.readyState === 1;
    res.json({
      mongo,
      configured,
      readyState: mongoose.connection.readyState,
      database: mongo ? mongoose.connection.name : null,
      note: configured
        ? "DATABASE_CONNECTION_STRING is configured"
        : "DATABASE_CONNECTION_STRING not set, using the local default",
    });
  };
  const findTodos = async (req, res) => {
    const { completed } = req.query;
    if (completed !== undefined) {
      res.json(await dao.findTodosByCompleted(completed === "true"));
      return;
    }
    res.json(await dao.findAllTodos());
  };
  const findTodoById = async (req, res) => {
    const todo = await dao.findTodoById(req.params.todoId);
    if (!todo) {
      res.status(404).json({ message: `Todo ${req.params.todoId} not found` });
      return;
    }
    res.json(todo);
  };
  const createTodo = async (req, res) => {
    if (!req.body.title) {
      res.status(400).json({ message: "A todo needs a title" });
      return;
    }
    res.json(await dao.createTodo(req.body));
  };
  const updateTodo = async (req, res) => {
    const { todoId } = req.params;
    await dao.updateTodo(todoId, req.body);
    const todo = await dao.findTodoById(todoId);
    if (!todo) {
      res.status(404).json({ message: `Todo ${todoId} not found` });
      return;
    }
    res.json(todo);
  };
  const deleteTodo = async (req, res) => {
    const { todoId } = req.params;
    const status = await dao.deleteTodo(todoId);
    if (status.deletedCount === 0) {
      res.status(404).json({ message: `Todo ${todoId} not found` });
      return;
    }
    res.json(status);
  };
  app.get("/lab6/status", status);
  app.get("/lab6/todos", findTodos);
  app.post("/lab6/todos", createTodo);
  app.get("/lab6/todos/:todoId", findTodoById);
  app.put("/lab6/todos/:todoId", updateTodo);
  app.delete("/lab6/todos/:todoId", deleteTodo);
}
