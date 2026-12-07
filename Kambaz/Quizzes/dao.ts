import model from "./model";
import { v4 as uuidv4 } from "uuid";
export default function QuizzesDao() {
  const findQuizzesForCourse = (courseId) => model.find({ course: courseId });
  const findPublishedQuizzesForCourse = (courseId) =>
    model.find({ course: courseId, published: true });
  const findQuizById = (quizId) => model.findById(quizId);
  const createQuiz = (quiz) => {
    const { _id, ...rest } = quiz;
    return model.create({ ...rest, _id: uuidv4() });
  };
  const updateQuiz = (quizId, quizUpdates) => {
    const { _id, course, ...updates } = quizUpdates;
    return model.updateOne({ _id: quizId }, { $set: updates });
  };
  const deleteQuiz = (quizId) => model.deleteOne({ _id: quizId });
  const deleteQuizzesForCourse = (courseId) => model.deleteMany({ course: courseId });
  return {
    findQuizzesForCourse,
    findPublishedQuizzesForCourse,
    findQuizById,
    createQuiz,
    updateQuiz,
    deleteQuiz,
    deleteQuizzesForCourse,
  };
}
