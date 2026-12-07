import QuizzesDao from "./dao";
import QuizAttemptsDao from "../QuizAttempts/dao";
import { gradeQuiz } from "./grade";
const EDITOR_ROLES = ["FACULTY", "ADMIN"];
const isEditor = (user) => Boolean(user && EDITOR_ROLES.includes(user.role));
const allowedAttempts = (quiz) => (quiz.multipleAttempts ? Math.max(1, quiz.howManyAttempts || 1) : 1);
export default function QuizRoutes(app) {
  const dao = QuizzesDao();
  const attemptsDao = QuizAttemptsDao();
  // Rejects the request unless a faculty or admin user is signed in
  const requireEditor = (req, res) => {
    if (!isEditor(req.session["currentUser"])) {
      res.status(403).json({ message: "Only faculty can change quizzes" });
      return false;
    }
    return true;
  };

  // Faculty see every quiz; students and visitors only see published quizzes
  const findQuizzesForCourse = async (req, res) => {
    const { courseId } = req.params;
    const currentUser = req.session["currentUser"];
    const quizzes = isEditor(currentUser)
      ? await dao.findQuizzesForCourse(courseId)
      : await dao.findPublishedQuizzesForCourse(courseId);
    res.json(quizzes);
  };
  const findQuizById = async (req, res) => {
    const quiz = await dao.findQuizById(req.params.quizId);
    if (!quiz || (!quiz.published && !isEditor(req.session["currentUser"]))) {
      res.status(404).json({ message: `Quiz ${req.params.quizId} not found` });
      return;
    }
    res.json(quiz);
  };
  const createQuizForCourse = async (req, res) => {
    if (!requireEditor(req, res)) return;
    const quiz = await dao.createQuiz({ ...req.body, course: req.params.courseId });
    res.json(quiz);
  };
  const updateQuiz = async (req, res) => {
    if (!requireEditor(req, res)) return;
    const { quizId } = req.params;
    await dao.updateQuiz(quizId, req.body);
    const quiz = await dao.findQuizById(quizId);
    if (!quiz) {
      res.status(404).json({ message: `Quiz ${quizId} not found` });
      return;
    }
    res.json(quiz);
  };
  const deleteQuiz = async (req, res) => {
    if (!requireEditor(req, res)) return;
    const { quizId } = req.params;
    await attemptsDao.deleteAttemptsForQuiz(quizId);
    res.json(await dao.deleteQuiz(quizId));
  };

  // Faculty preview: scores the answers without saving anything
  const gradePreview = async (req, res) => {
    if (!requireEditor(req, res)) return;
    const quiz = await dao.findQuizById(req.params.quizId);
    if (!quiz) {
      res.status(404).json({ message: "Quiz not found" });
      return;
    }
    res.json({ ...gradeQuiz(quiz, req.body.answers), submittedAt: new Date() });
  };

  // Student attempt: scores on the server, enforces the attempt limit, saves per student
  const submitAttempt = async (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.status(401).json({ message: "Sign in to take this quiz" });
      return;
    }
    const quiz = await dao.findQuizById(req.params.quizId);
    if (!quiz || !quiz.published) {
      res.status(404).json({ message: "Quiz not found" });
      return;
    }
    if (quiz.accessCode && req.body.accessCode !== quiz.accessCode) {
      res.status(403).json({ message: "Incorrect access code" });
      return;
    }
    const used = await attemptsDao.countAttempts(quiz._id, currentUser._id);
    if (used >= allowedAttempts(quiz)) {
      res.status(403).json({ message: "No attempts left for this quiz" });
      return;
    }
    const graded = gradeQuiz(quiz, req.body.answers);
    const attempt = await attemptsDao.createAttempt({
      ...graded,
      quiz: quiz._id,
      user: currentUser._id,
      course: quiz.course,
      attemptNumber: used + 1,
    });
    res.json(attempt);
  };
  const findLatestAttempt = async (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    const quiz = await dao.findQuizById(req.params.quizId);
    if (!quiz) {
      res.status(404).json({ message: "Quiz not found" });
      return;
    }
    const attempt = await attemptsDao.findLatestAttempt(quiz._id, currentUser._id);
    const attemptsUsed = await attemptsDao.countAttempts(quiz._id, currentUser._id);
    res.json({ attempt, attemptsUsed, attemptsAllowed: allowedAttempts(quiz) });
  };
  const findLatestAttemptsForCourse = async (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.json([]);
      return;
    }
    res.json(await attemptsDao.findLatestAttemptsForCourse(req.params.courseId, currentUser._id));
  };

  app.get("/api/courses/:courseId/quizzes", findQuizzesForCourse);
  app.post("/api/courses/:courseId/quizzes", createQuizForCourse);
  app.get("/api/courses/:courseId/quizzes/attempts", findLatestAttemptsForCourse);
  app.get("/api/quizzes/:quizId", findQuizById);
  app.put("/api/quizzes/:quizId", updateQuiz);
  app.delete("/api/quizzes/:quizId", deleteQuiz);
  app.post("/api/quizzes/:quizId/preview", gradePreview);
  app.post("/api/quizzes/:quizId/attempts", submitAttempt);
  app.get("/api/quizzes/:quizId/attempts/latest", findLatestAttempt);
}
