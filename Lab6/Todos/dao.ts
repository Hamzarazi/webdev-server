import model from "./model";
import { v4 as uuidv4 } from "uuid";
export default function TodosDao() {
  const findAllTodos = () => model.find();
  const findTodosByCompleted = (completed) => model.find({ completed });
  const findTodoById = (todoId) => model.findById(todoId);
  const createTodo = (todo) => {
    const { _id, id, ...rest } = todo;
    return model.create({ ...rest, _id: uuidv4() });
  };
  const updateTodo = (todoId, todoUpdates) => {
    const { _id, id, ...updates } = todoUpdates;
    return model.updateOne({ _id: todoId }, { $set: updates });
  };
  const deleteTodo = (todoId) => model.deleteOne({ _id: todoId });
  const countTodos = () => model.countDocuments();
  return {
    findAllTodos,
    findTodosByCompleted,
    findTodoById,
    createTodo,
    updateTodo,
    deleteTodo,
    countTodos,
  };
}
