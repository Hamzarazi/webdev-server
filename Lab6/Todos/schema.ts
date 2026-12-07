import mongoose from "mongoose";
const todoSchema = new mongoose.Schema(
  {
    _id: String,
    title: { type: String, required: true },
    description: { type: String, default: "" },
    completed: { type: Boolean, default: false },
  },
  // virtuals adds an "id" copy of "_id" to every JSON response
  { collection: "todos", toJSON: { virtuals: true } },
);
export default todoSchema;
