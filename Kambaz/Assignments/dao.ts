import model from "./model";
import { v4 as uuidv4 } from "uuid";
export default function AssignmentsDao() {
  const findAssignmentsForCourse = (courseId) => model.find({ course: courseId });
  const findAssignmentById = (assignmentId) => model.findById(assignmentId);
  const createAssignment = (assignment) => {
    const { _id, ...rest } = assignment;
    return model.create({ ...rest, _id: uuidv4() });
  };
  const updateAssignment = (assignmentId, assignmentUpdates) => {
    const { _id, ...updates } = assignmentUpdates;
    return model.updateOne({ _id: assignmentId }, { $set: updates });
  };
  const deleteAssignment = (assignmentId) => model.deleteOne({ _id: assignmentId });
  const deleteAssignmentsForCourse = (courseId) => model.deleteMany({ course: courseId });
  return {
    findAssignmentsForCourse,
    findAssignmentById,
    createAssignment,
    updateAssignment,
    deleteAssignment,
    deleteAssignmentsForCourse,
  };
}
