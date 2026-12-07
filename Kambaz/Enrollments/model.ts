import mongoose from "mongoose";
import schema from "./schema";
// populate() needs the referenced models registered
import "../Courses/model";
import "../Users/model";
const model = mongoose.model("EnrollmentModel", schema);
export default model;
