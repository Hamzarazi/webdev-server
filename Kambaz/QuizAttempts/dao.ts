import model from "./model";
import { v4 as uuidv4 } from "uuid";
export default function QuizAttemptsDao() {
  const countAttempts = (quizId, userId) => model.countDocuments({ quiz: quizId, user: userId });
  const findLatestAttempt = (quizId, userId) =>
    model.findOne({ quiz: quizId, user: userId }).sort({ attemptNumber: -1 });
  // Latest attempt per quiz for one user in one course
  async function findLatestAttemptsForCourse(courseId, userId) {
    const attempts = await model.find({ course: courseId, user: userId }).sort({ attemptNumber: -1 });
    const latest = new Map();
    for (const attempt of attempts) {
      if (!latest.has(attempt.quiz)) latest.set(attempt.quiz, attempt);
    }
    return [...latest.values()];
  }
  const createAttempt = (attempt) => model.create({ ...attempt, _id: uuidv4() });
  const deleteAttemptsForQuiz = (quizId) => model.deleteMany({ quiz: quizId });
  const deleteAttemptsForCourse = (courseId) => model.deleteMany({ course: courseId });
  return {
    countAttempts,
    findLatestAttempt,
    findLatestAttemptsForCourse,
    createAttempt,
    deleteAttemptsForQuiz,
    deleteAttemptsForCourse,
  };
}
