import model from "./model";
import { v4 as uuidv4 } from "uuid";
export default function ModulesDao() {
  function findModulesForCourse(courseId) {
    return model.find({ course: courseId });
  }
  function findModuleById(moduleId) {
    return model.findById(moduleId);
  }
  function createModule(module) {
    const { _id, editing, ...rest } = module;
    return model.create({ description: "", lessons: [], ...rest, _id: uuidv4() });
  }
  function deleteModule(moduleId) {
    return model.deleteOne({ _id: moduleId });
  }
  function deleteModulesForCourse(courseId) {
    return model.deleteMany({ course: courseId });
  }
  function updateModule(moduleId, moduleUpdates) {
    const { _id, editing, ...updates } = moduleUpdates;
    return model.updateOne({ _id: moduleId }, { $set: updates });
  }
  return {
    findModulesForCourse,
    findModuleById,
    createModule,
    deleteModule,
    deleteModulesForCourse,
    updateModule,
  };
}
